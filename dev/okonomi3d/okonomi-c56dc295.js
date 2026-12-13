(()=>{var ag=Object.defineProperty;var lg=(i,t)=>{for(var e in t)ag(i,e,{get:t[e],enumerable:!0})};var Up=0,td=1,Fp=2;var nl=1,Xc=2,_o=3,Ps=0,Gn=1,Ke=2,ir=0,yo=1,ed=2,nd=3,id=4,Op=5;var sr=100,Bp=101,zp=102,kp=103,Hp=104,Gp=200,Vp=201,Wp=202,Xp=203,sd=204,rd=205,qp=206,Yp=207,$p=208,Zp=209,Jp=210,Kp=211,Qp=212,jp=213,tm=214,uc=0,dc=1,fc=2,jr=3,pc=4,mc=5,gc=6,xc=7,od=0,em=1,nm=2,Ui=0,ad=1,ld=2,cd=3,il=4,hd=5,ud=6,dd=7;var fd=300,rr=301,vo=302,qc=303,Yc=304,Es=1e3,Pi=1001,_c=1002,pn=1003,im=1004;var sl=1005;var zn=1006,$c=1007;var os=1008;var qn=1009,pd=1010,md=1011,Mo=1012,Zc=1013,Ei=1014,fi=1015,Ti=1016,Jc=1017,Kc=1018,or=1020,gd=35902,xd=35899,_d=1021,yd=1022,wi=1023,es=1026,as=1027,Qc=1028,jc=1029,Ls=1030,th=1031;var eh=1033,rl=33776,ol=33777,al=33778,ll=33779,nh=35840,ih=35841,sh=35842,rh=35843,oh=36196,ah=37492,lh=37496,ch=37488,hh=37489,cl=37490,uh=37491,dh=37808,fh=37809,ph=37810,mh=37811,gh=37812,xh=37813,_h=37814,yh=37815,vh=37816,Mh=37817,Sh=37818,bh=37819,Eh=37820,Th=37821,wh=36492,Ah=36494,Rh=36495,Ch=36283,Ih=36284,hl=36285,Ph=36286;var ya=2300,yc=2301,cc=2302,Gu=2303,Vu=2400,Wu=2401,Xu=2402;var sm=3200;var Lh=0,rm=1,ls="",fn="srgb",va="srgb-linear",Ma="linear",Te="srgb";var hc=7680;var om=519,am=512,lm=513,cm=514,vd=515,hm=516,um=517,Md=518,Sd=519,bd=35044;var Ed="300 es",di=2e3,to=2001;function cg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function hg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dm(){let i=Sa("canvas");return i.style.display="block",i}var jf={},eo=null;function ba(...i){let t="THREE."+i.shift();eo?eo("log",t,...i):console.log(t,...i)}function fm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=fm(i);let t="THREE."+i.shift();if(eo)eo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Wt(...i){i=fm(i);let t="THREE."+i.shift();if(eo)eo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ga(...i){let t=i.join(" ");t in jf||(jf[t]=!0,Xt(...i))}function pm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var mm={[uc]:uc,[fc]:gc,[pc]:pc,[jr]:mc,[dc]:dc,[gc]:fc,[xc]:xc,[mc]:jr},Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gu=Math.PI/180,Ea=180/Math.PI;function Ds(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function ug(i,t){return(i%t+t)%t}function xu(i,t,e){return(1-e)*i+e*t}function gm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xm(i,t){if(t.constructor===Float32Array)return i;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function _m(i,t){if(t.constructor===Float32Array)return i;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Id=class Id{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Id.prototype.isVector2=!0;var it=Id,ii=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(u!==_||l!==f||c!==d||h!==g){let p=l*f+c*d+h*g+u*_;p<0&&(f=-f,d=-d,g=-g,_=-_,p=-p);let m=1-a;if(p<.9995){let y=Math.acos(p),E=Math.sin(y);m=Math.sin(m*y)/E,a=Math.sin(a*y)/E,l=l*m+f*a,c=c*m+d*a,h=h*m+g*a,u=u*m+_*a}else{l=l*m+f*a,c=c*m+d*a,h=h*m+g*a,u=u*m+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Pd=class Pd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _u.copy(this).projectOnVector(t),this.sub(_u)}reflect(t){return this.sub(_u.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pd.prototype.isVector3=!0;var A=Pd,_u=new A,tp=new ii,Ld=class Ld{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],p=s[3],m=s[6],y=s[1],E=s[4],v=s[7],R=s[2],w=s[5],x=s[8];return r[0]=o*_+a*y+l*R,r[3]=o*p+a*E+l*w,r[6]=o*m+a*v+l*x,r[1]=c*_+h*y+u*R,r[4]=c*p+h*E+u*w,r[7]=c*m+h*v+u*x,r[2]=f*_+d*y+g*R,r[5]=f*p+d*E+g*w,r[8]=f*m+d*v+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ga("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yu.makeScale(t,e)),this}rotate(t){return ga("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yu.makeRotation(-t)),this}translate(t,e){return ga("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ld.prototype.isMatrix3=!0;var Zt=Ld,yu=new Zt,ep=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),np=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dg(){let i={enabled:!0,workingColorSpace:va,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?Ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[va]:{primaries:t,whitePoint:n,transfer:Ma,toXYZ:ep,fromXYZ:np,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:ep,fromXYZ:np,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}var pe=dg();function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nr,vc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Nr===void 0&&(Nr=Sa("canvas")),Nr.width=t.width,Nr.height=t.height;let s=Nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Nr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Sa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ts(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ts(e[n]/255)*255):e[n]=ts(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fg=0,no=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vu(s[o].image)):r.push(vu(s[o]))}else r=vu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vu(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?vc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var pg=0,Mu=new A,kn=class i extends Li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pi,s=Pi,r=zn,o=os,a=wi,l=qn,c=i.DEFAULT_ANISOTROPY,h=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Ds(),this.name="",this.source=new no(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mu).x}get height(){return this.source.getSize(Mu).y}get depth(){return this.source.getSize(Mu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Es:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case _c:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Es:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case _c:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=fd;kn.DEFAULT_ANISOTROPY=1;var Dd=class Dd{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,v=(d+1)/2,R=(m+1)/2,w=(h+f)/4,x=(u+_)/4,b=(g+p)/4;return E>v&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=x/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=b/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dd.prototype.isVector4=!0;var ze=Dd,Mc=class extends Li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new kn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new no(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Mc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ta=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sc=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Wc=class Wc{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,p)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ur.setFromMatrixColumn(t,0).length(),r=1/Ur.setFromMatrixColumn(t,1).length(),o=1/Ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mg,t,gg)}lookAt(t,e,n){let s=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),ys.crossVectors(n,ti),ys.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),ys.crossVectors(n,ti)),ys.normalize(),Ol.crossVectors(ti,ys),s[0]=ys.x,s[4]=Ol.x,s[8]=ti.x,s[1]=ys.y,s[5]=Ol.y,s[9]=ti.y,s[2]=ys.z,s[6]=Ol.z,s[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],E=n[7],v=n[11],R=n[15],w=s[0],x=s[4],b=s[8],D=s[12],I=s[1],F=s[5],B=s[9],N=s[13],P=s[2],z=s[6],q=s[10],V=s[14],st=s[3],W=s[7],J=s[11],et=s[15];return r[0]=o*w+a*I+l*P+c*st,r[4]=o*x+a*F+l*z+c*W,r[8]=o*b+a*B+l*q+c*J,r[12]=o*D+a*N+l*V+c*et,r[1]=h*w+u*I+f*P+d*st,r[5]=h*x+u*F+f*z+d*W,r[9]=h*b+u*B+f*q+d*J,r[13]=h*D+u*N+f*V+d*et,r[2]=g*w+_*I+p*P+m*st,r[6]=g*x+_*F+p*z+m*W,r[10]=g*b+_*B+p*q+m*J,r[14]=g*D+_*N+p*V+m*et,r[3]=y*w+E*I+v*P+R*st,r[7]=y*x+E*F+v*z+R*W,r[11]=y*b+E*B+v*q+R*J,r[15]=y*D+E*N+v*V+R*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],p=t[11],m=t[15],y=l*d-c*f,E=a*d-c*u,v=a*f-l*u,R=o*d-c*h,w=o*f-l*h,x=o*u-a*h;return e*(_*y-p*E+m*v)-n*(g*y-p*R+m*w)+s*(g*E-_*R+m*x)-r*(g*v-_*w+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],p=t[14],m=t[15],y=e*a-n*o,E=e*l-s*o,v=e*c-r*o,R=n*l-s*a,w=n*c-r*a,x=s*c-r*l,b=h*_-u*g,D=h*p-f*g,I=h*m-d*g,F=u*p-f*_,B=u*m-d*_,N=f*m-d*p,P=y*N-E*B+v*F+R*I-w*D+x*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/P;return t[0]=(a*N-l*B+c*F)*z,t[1]=(s*B-n*N-r*F)*z,t[2]=(_*x-p*w+m*R)*z,t[3]=(f*w-u*x-d*R)*z,t[4]=(l*I-o*N-c*D)*z,t[5]=(e*N-s*I+r*D)*z,t[6]=(p*v-g*x-m*E)*z,t[7]=(h*x-f*v+d*E)*z,t[8]=(o*B-a*I+c*b)*z,t[9]=(n*I-e*B-r*b)*z,t[10]=(g*w-_*v+m*y)*z,t[11]=(u*v-h*w-d*y)*z,t[12]=(a*D-o*F-l*b)*z,t[13]=(e*F-n*D+s*b)*z,t[14]=(_*E-g*R-p*y)*z,t[15]=(h*R-u*E+f*y)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,p=o*u,m=a*u,y=l*c,E=l*h,v=l*u,R=n.x,w=n.y,x=n.z;return s[0]=(1-(_+m))*R,s[1]=(d+v)*R,s[2]=(g-E)*R,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+m))*w,s[6]=(p+y)*w,s[7]=0,s[8]=(g+E)*x,s[9]=(p-y)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ur.set(s[0],s[1],s[2]).length(),a=Ur.set(s[4],s[5],s[6]).length(),l=Ur.set(s[8],s[9],s[10]).length();r<0&&(o=-o),vi.copy(this);let c=1/o,h=1/a,u=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=u,vi.elements[9]*=u,vi.elements[10]*=u,e.setFromRotationMatrix(vi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=di,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===di)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===to)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=di,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===di)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===to)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Wc.prototype.isMatrix4=!0;var we=Wc,Ur=new A,vi=new we,mg=new A(0,0,0),gg=new A(1,1,1),ys=new A,Ol=new A,ti=new A,ip=new we,sp=new ii,Ze=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ip.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ip,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sp.setFromEuler(this),this.setFromQuaternion(sp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ze.DEFAULT_ORDER="XYZ";var io=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xg=0,rp=new A,Fr=new ii,$i=new we,Bl=new A,oa=new A,_g=new A,yg=new ii,op=new A(1,0,0),ap=new A(0,1,0),lp=new A(0,0,1),cp={type:"added"},vg={type:"removed"},Or={type:"childadded",child:null},Su={type:"childremoved",child:null},ke=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new A,e=new Ze,n=new ii,s=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new Zt}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.premultiply(Fr),this}rotateX(t){return this.rotateOnAxis(op,t)}rotateY(t){return this.rotateOnAxis(ap,t)}rotateZ(t){return this.rotateOnAxis(lp,t)}translateOnAxis(t,e){return rp.copy(t).applyQuaternion(this.quaternion),this.position.add(rp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(op,t)}translateY(t){return this.translateOnAxis(ap,t)}translateZ(t){return this.translateOnAxis(lp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Bl.copy(t):Bl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(oa,Bl,this.up):$i.lookAt(Bl,oa,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix($i),this.quaternion.premultiply(Fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cp),Or.child=t,this.dispatchEvent(Or),Or.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vg),Su.child=t,this.dispatchEvent(Su),Su.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cp),Or.child=t,this.dispatchEvent(Or),Or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,t,_g),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,yg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ke.DEFAULT_UP=new A(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ee=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mg={type:"move"},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ym={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},zl={h:0,s:0,l:0};function bu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=ug(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=bu(o,r,t+1/3),this.g=bu(o,r,t),this.b=bu(o,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=fn){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=ym[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}copyLinearToSRGB(t){return this.r=Qr(t.r),this.g=Qr(t.g),this.b=Qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return pe.workingToColorSpace(Ln.copy(this),t),Math.round(re(Ln.r*255,0,255))*65536+Math.round(re(Ln.g*255,0,255))*256+Math.round(re(Ln.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=fn){pe.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,s=Ln.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vs),this.setHSL(vs.h+t,vs.s+e,vs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vs),t.getHSL(zl);let n=xu(vs.h,zl.h,e),s=xu(vs.s,zl.s,e),r=xu(vs.l,zl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new qt;qt.NAMES=ym;var ro=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Mi=new A,Zi=new A,Eu=new A,Ji=new A,Br=new A,zr=new A,hp=new A,Tu=new A,wu=new A,Au=new A,Ru=new ze,Cu=new ze,Iu=new ze,ji=class i{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mi.subVectors(t,e),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mi.subVectors(s,e),Zi.subVectors(n,e),Eu.subVectors(t,e);let o=Mi.dot(Mi),a=Mi.dot(Zi),l=Mi.dot(Eu),c=Zi.dot(Zi),h=Zi.dot(Eu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(o,Ji.y),l.addScaledVector(a,Ji.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ru.setScalar(0),Cu.setScalar(0),Iu.setScalar(0),Ru.fromBufferAttribute(t,e),Cu.fromBufferAttribute(t,n),Iu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ru,r.x),o.addScaledVector(Cu,r.y),o.addScaledVector(Iu,r.z),o}static isFrontFacing(t,e,n,s){return Mi.subVectors(n,e),Zi.subVectors(t,e),Mi.cross(Zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),Mi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Br.subVectors(s,n),zr.subVectors(r,n),Tu.subVectors(t,n);let l=Br.dot(Tu),c=zr.dot(Tu);if(l<=0&&c<=0)return e.copy(n);wu.subVectors(t,s);let h=Br.dot(wu),u=zr.dot(wu);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Br,o);Au.subVectors(t,r);let d=Br.dot(Au),g=zr.dot(Au);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(zr,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return hp.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(hp,a);let m=1/(p+_+f);return o=_*m,a=f*m,e.copy(n).addScaledVector(Br,o).addScaledVector(zr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Di=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),kl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kl.copy(n.boundingBox)),kl.applyMatrix4(t.matrixWorld),this.union(kl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(aa),Hl.subVectors(this.max,aa),kr.subVectors(t.a,aa),Hr.subVectors(t.b,aa),Gr.subVectors(t.c,aa),Ms.subVectors(Hr,kr),Ss.subVectors(Gr,Hr),Zs.subVectors(kr,Gr);let e=[0,-Ms.z,Ms.y,0,-Ss.z,Ss.y,0,-Zs.z,Zs.y,Ms.z,0,-Ms.x,Ss.z,0,-Ss.x,Zs.z,0,-Zs.x,-Ms.y,Ms.x,0,-Ss.y,Ss.x,0,-Zs.y,Zs.x,0];return!Pu(e,kr,Hr,Gr,Hl)||(e=[1,0,0,0,1,0,0,0,1],!Pu(e,kr,Hr,Gr,Hl))?!1:(Gl.crossVectors(Ms,Ss),e=[Gl.x,Gl.y,Gl.z],Pu(e,kr,Hr,Gr,Hl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ki=[new A,new A,new A,new A,new A,new A,new A,new A],Si=new A,kl=new Di,kr=new A,Hr=new A,Gr=new A,Ms=new A,Ss=new A,Zs=new A,aa=new A,Hl=new A,Gl=new A,Js=new A;function Pu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Js.fromArray(i,r);let a=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),l=t.dot(Js),c=e.dot(Js),h=n.dot(Js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var nn=new A,Vl=new it,Sg=0,rn=class extends Li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bd,this.updateRanges=[],this.gpuType=fi,this.version=0,this._normalizationScale=t!==void 0?Dh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vl.fromBufferAttribute(this,e),Vl.applyMatrix3(t),this.setXY(e,Vl.x,Vl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_m(t,this.array)}};var wa=class extends rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Aa=class extends rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends rn{constructor(t,e,n){super(new Float32Array(t),e,n)}},bg=new Di,la=new A,Lu=new A,Ts=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;la.subVectors(t,this.center);let e=la.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(la,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(la.copy(t.center).add(Lu)),this.expandByPoint(la.copy(t.center).sub(Lu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Eg=0,ui=new we,Du=new ke,Vr=new A,ei=new Di,ca=new Di,dn=new A,qe=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cg(t)?Aa:wa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,n){return ui.makeTranslation(t,e,n),this.applyMatrix4(ui),this}scale(t,e,n){return ui.makeScale(t,e,n),this.applyMatrix4(ui),this}lookAt(t){return Du.lookAt(t),Du.updateMatrix(),this.applyMatrix4(Du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ca.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(ei.min,ca.min),ei.expandByPoint(dn),dn.addVectors(ei.max,ca.max),ei.expandByPoint(dn)):(ei.expandByPoint(ca.min),ei.expandByPoint(ca.max))}ei.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(dn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&(Vr.fromBufferAttribute(t,c),dn.add(Vr)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new A,l[D]=new A;let h=new A,u=new A,f=new A,d=new it,g=new it,_=new it,p=new A,m=new A;function y(D,I,F){c[D]=c[I]=c[F]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,F),d.fromBufferAttribute(r,D),g.fromBufferAttribute(r,I),_.fromBufferAttribute(r,F),u.sub(h),f.sub(h),g.sub(d),_.sub(d);let B=1/(g.x*_.y-_.x*g.y);isFinite(B)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(B),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(B),a[D].add(p),a[I].add(p),a[F].add(p),l[D].add(m),l[I].add(m),l[F].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,I=E.length;D<I;++D){let F=E[D],B=F.start,N=F.count;for(let P=B,z=B+N;P<z;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let v=new A,R=new A,w=new A,x=new A;function b(D){w.fromBufferAttribute(s,D),x.copy(w);let I=a[D];v.copy(I),v.sub(w.multiplyScalar(w.dot(I))).normalize(),R.crossVectors(x,I);let B=R.dot(l[D])<0?-1:1;o.setXYZW(D,v.x,v.y,v.z,B)}for(let D=0,I=n.count;D<I;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new rn(f,h,u)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},bc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bd,this.updateRanges=[],this.version=0,this.uuid=Ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=up(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=up(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function up(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ds()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Bn=new A,Ra=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Dh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xm(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_m(t,this.data.array)}},Nu=new A,Tg=new A,wg=new Zt,ni=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Nu.subVectors(n,e).cross(Tg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Nu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wg.getNormalMatrix(t),s=this.coplanarPoint(Nu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ag=0,ns=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=yo,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sd,this.blendDst=rd,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=om,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hc,this.stencilZFail=hc,this.stencilZPass=hc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ni().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},oo=class extends ns{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wr,ha=new A,Xr=new A,qr=new A,Yr=new it,ua=new it,vm=new we,Wl=new A,da=new A,Xl=new A,dp=new it,Uu=new it,fp=new it,Ca=class extends ke{constructor(t=new oo){if(super(),this.isSprite=!0,this.type="Sprite",Wr===void 0){Wr=new qe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bc(e,5);Wr.setIndex([0,1,2,0,2,3]),Wr.setAttribute("position",new Ra(n,3,0,!1)),Wr.setAttribute("uv",new Ra(n,2,3,!1))}this.geometry=Wr,this.material=t,this.center=new it(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Wt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xr.setFromMatrixScale(this.matrixWorld),vm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xr.multiplyScalar(-qr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ql(Wl.set(-.5,-.5,0),qr,o,Xr,s,r),ql(da.set(.5,-.5,0),qr,o,Xr,s,r),ql(Xl.set(.5,.5,0),qr,o,Xr,s,r),dp.set(0,0),Uu.set(1,0),fp.set(1,1);let a=t.ray.intersectTriangle(Wl,da,Xl,!1,ha);if(a===null&&(ql(da.set(-.5,.5,0),qr,o,Xr,s,r),Uu.set(0,1),a=t.ray.intersectTriangle(Wl,Xl,da,!1,ha),a===null))return;let l=t.ray.origin.distanceTo(ha);l<t.near||l>t.far||e.push({distance:l,point:ha.clone(),uv:ji.getInterpolation(ha,Wl,da,Xl,dp,Uu,fp,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function ql(i,t,e,n,s,r){Yr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ua.x=r*Yr.x-s*Yr.y,ua.y=s*Yr.x+r*Yr.y):ua.copy(Yr),i.copy(t),i.x+=ua.x,i.y+=ua.y,i.applyMatrix4(vm)}var Qi=new A,Fu=new A,Yl=new A,$l=new A,Ia=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fu.copy(t).add(e).multiplyScalar(.5),Yl.copy(e).sub(t).normalize(),$l.copy(this.origin).sub(Fu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Yl),a=$l.dot(this.direction),l=-$l.dot(Yl),c=$l.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fu).addScaledVector(Yl,f),d}intersectSphere(t,e){if(t.radius<0)return null;Qi.subVectors(t.center,this.origin);let n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,g=e.x-o.x,_=e.y-o.y,p=e.z-o.z,m=n.x-o.x,y=n.y-o.y,E=n.z-o.z,v=Math.abs(l),R=Math.abs(c),w=Math.abs(h),x,b,D,I,F,B,N,P,z,q,V,st;if(v>=R&&v>=w?(D=l,B=u,z=g,st=m,l>=0?(x=c,b=h,I=f,F=d,N=_,P=p,q=y,V=E):(x=h,b=c,I=d,F=f,N=p,P=_,q=E,V=y)):R>=w?(D=c,B=f,z=_,st=y,c>=0?(x=h,b=l,I=d,F=u,N=p,P=g,q=E,V=m):(x=l,b=h,I=u,F=d,N=g,P=p,q=m,V=E)):(D=h,B=d,z=p,st=E,h>=0?(x=l,b=c,I=u,F=f,N=g,P=_,q=m,V=y):(x=c,b=l,I=f,F=u,N=_,P=g,q=y,V=m)),D===0)return null;let W=x/D,J=b/D,et=1/D,Rt=I-W*B,Gt=F-J*B,$=N-W*z,vt=P-J*z,Ct=q-W*st,Bt=V-J*st,Mt=Ct*vt-Bt*$,zt=Rt*Bt-Gt*Ct,Fe=$*Gt-vt*Rt;if(s){if(Mt<0||zt<0||Fe<0)return null}else if((Mt<0||zt<0||Fe<0)&&(Mt>0||zt>0||Fe>0))return null;let Vt=Mt+zt+Fe;if(Vt===0)return null;let ie=et*(Mt*B+zt*z+Fe*st);return(Vt>0?ie<0:ie>0)?null:this.at(ie/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},is=class extends ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=od,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pp=new we,Ks=new Ia,Zl=new Ts,mp=new A,Jl=new A,Kl=new A,Ql=new A,Ou=new A,jl=new A,gp=new A,tc=new A,mn=class extends ke{constructor(t=new qe,e=new is){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){jl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ou.fromBufferAttribute(u,t),o?jl.addScaledVector(Ou,h):jl.addScaledVector(Ou.sub(e),h))}e.add(jl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zl.copy(n.boundingSphere),Zl.applyMatrix4(r),Ks.copy(t.ray).recast(t.near),!(Zl.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(Zl,mp)===null||Ks.origin.distanceToSquared(mp)>(t.far-t.near)**2))&&(pp.copy(r).invert(),Ks.copy(t.ray).applyMatrix4(pp),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ks)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),E=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,R=E;v<R;v+=3){let w=a.getX(v),x=a.getX(v+1),b=a.getX(v+2);s=ec(this,m,t,n,c,h,u,w,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let y=a.getX(p),E=a.getX(p+1),v=a.getX(p+2);s=ec(this,o,t,n,c,h,u,y,E,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),E=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,R=E;v<R;v+=3){let w=v,x=v+1,b=v+2;s=ec(this,m,t,n,c,h,u,w,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let y=p,E=p+1,v=p+2;s=ec(this,o,t,n,c,h,u,y,E,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Rg(i,t,e,n,s,r,o,a){let l;if(t.side===Gn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ps,a),l===null)return null;tc.copy(a),tc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(tc);return c<e.near||c>e.far?null:{distance:c,point:tc.clone(),object:i}}function ec(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Jl),i.getVertexPosition(l,Kl),i.getVertexPosition(c,Ql);let h=Rg(i,t,e,n,Jl,Kl,Ql,gp);if(h){let u=new A;ji.getBarycoord(gp,Jl,Kl,Ql,u),s&&(h.uv=ji.getInterpolatedAttribute(s,a,l,c,u,new it)),r&&(h.uv1=ji.getInterpolatedAttribute(r,a,l,c,u,new it)),o&&(h.normal=ji.getInterpolatedAttribute(o,a,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new A,materialIndex:0};ji.getNormal(Jl,Kl,Ql,f.normal),h.face=f,h.barycoord=u}return h}var Pa=class extends kn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=pn,h=pn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var La=class extends rn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$r=new we,xp=new we,nc=[],_p=new Di,Cg=new we,fa=new mn,pa=new Ts,Hn=class extends mn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new La(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$r),_p.copy(t.boundingBox).applyMatrix4($r),this.boundingBox.union(_p)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$r),pa.copy(t.boundingSphere).applyMatrix4($r),this.boundingSphere.union(pa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(n),t.ray.intersectsSphere(pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$r),xp.multiplyMatrices(n,$r),fa.matrixWorld=xp,fa.raycast(t,nc);for(let o=0,a=nc.length;o<a;o++){let l=nc[o];l.instanceId=r,l.object=this,e.push(l)}nc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new La(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pa(new Float32Array(s*this.count),s,this.count,Qc,fi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qs=new Ts,Ig=new it(.5,.5),ic=new A,ws=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,o=new ni){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],p=r[10],m=r[11],y=r[12],E=r[13],v=r[14],R=r[15];if(s[0].setComponents(c-o,d-h,m-g,R-y).normalize(),s[1].setComponents(c+o,d+h,m+g,R+y).normalize(),s[2].setComponents(c+a,d+u,m+_,R+E).normalize(),s[3].setComponents(c-a,d-u,m-_,R-E).normalize(),n)s[4].setComponents(l,f,p,v).normalize(),s[5].setComponents(c-l,d-f,m-p,R-v).normalize();else if(s[4].setComponents(c-l,d-f,m-p,R-v).normalize(),e===di)s[5].setComponents(c+l,d+f,m+p,R+v).normalize();else if(e===to)s[5].setComponents(l,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(t){Qs.center.set(0,0,0);let e=Ig.distanceTo(t.center);return Qs.radius=.7071067811865476+e,Qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ic.x=s.normal.x>0?t.max.x:t.min.x,ic.y=s.normal.y>0?t.max.y:t.min.y,ic.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ic)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yp=new we,Ec=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ws),n[s].setFromProjectionMatrix(yp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ws),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Da=class extends kn{constructor(t=[],e=rr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},As=class extends kn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ss=class extends kn{constructor(t,e,n=Ei,s,r,o,a=pn,l=pn,c,h=es,u=1){if(h!==es&&h!==as)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new no(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Na=class extends ss{constructor(t,e=Ei,n=rr,s,r,o=pn,a=pn,l,c=es){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ua=class extends kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},He=class i extends qe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function g(_,p,m,y,E,v,R,w,x,b,D){let I=v/x,F=R/b,B=v/2,N=R/2,P=w/2,z=x+1,q=b+1,V=0,st=0,W=new A;for(let J=0;J<q;J++){let et=J*F-N;for(let Rt=0;Rt<z;Rt++){let Gt=Rt*I-B;W[_]=Gt*y,W[p]=et*E,W[m]=P,c.push(W.x,W.y,W.z),W[_]=0,W[p]=0,W[m]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(Rt/x),u.push(1-J/b),V+=1}}for(let J=0;J<b;J++)for(let et=0;et<x;et++){let Rt=f+et+z*J,Gt=f+et+z*(J+1),$=f+(et+1)+z*(J+1),vt=f+(et+1)+z*J;l.push(Rt,Gt,vt),l.push(Gt,$,vt),st+=6}a.addGroup(d,st,D),d+=st,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ao=class i extends qe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=n*2+r,_=s+1,p=new A,m=new A;for(let y=0;y<=g;y++){let E=0,v=0,R=0,w=0;if(y<=n){let D=y/n,I=D*Math.PI/2;v=-h-t*Math.cos(I),R=t*Math.sin(I),w=-t*Math.cos(I),E=D*u}else if(y<=n+r){let D=(y-n)/r;v=-h+D*e,R=t,w=0,E=u+D*f}else{let D=(y-n-r)/n,I=D*Math.PI/2;v=h+t*Math.sin(I),R=t*Math.cos(I),w=t*Math.sin(I),E=u+f+D*u}let x=Math.max(0,Math.min(1,E/d)),b=0;y===0?b=.5/s:y===g&&(b=-.5/s);for(let D=0;D<=s;D++){let I=D/s,F=I*Math.PI*2,B=Math.sin(F),N=Math.cos(F);m.x=-R*N,m.y=v,m.z=R*B,a.push(m.x,m.y,m.z),p.set(-R*N,w,R*B),p.normalize(),l.push(p.x,p.y,p.z),c.push(I+b,x)}if(y>0){let D=(y-1)*_;for(let I=0;I<s;I++){let F=D+I,B=D+I+1,N=y*_+I,P=y*_+I+1;o.push(F,B,N),o.push(B,P,N)}}}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},rs=class i extends qe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new A,h=new it;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},sn=class i extends qe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],p=n/2,m=0;y(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(d,2));function y(){let v=new A,R=new A,w=0,x=(e-t)/n;for(let b=0;b<=r;b++){let D=[],I=b/r,F=I*(e-t)+t;for(let B=0;B<=s;B++){let N=B/s,P=N*l+a,z=Math.sin(P),q=Math.cos(P);R.x=F*z,R.y=-I*n+p,R.z=F*q,u.push(R.x,R.y,R.z),v.set(z,x,q).normalize(),f.push(v.x,v.y,v.z),d.push(N,1-I),D.push(g++)}_.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){let I=_[D][b],F=_[D+1][b],B=_[D+1][b+1],N=_[D][b+1];(t>0||D!==0)&&(h.push(I,F,N),w+=3),(e>0||D!==r-1)&&(h.push(F,B,N),w+=3)}c.addGroup(m,w,0),m+=w}function E(v){let R=g,w=new it,x=new A,b=0,D=v===!0?t:e,I=v===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,p*I,0),f.push(0,I,0),d.push(.5,.5),g++;let F=g;for(let B=0;B<=s;B++){let P=B/s*l+a,z=Math.cos(P),q=Math.sin(P);x.x=D*q,x.y=p*I,x.z=D*z,u.push(x.x,x.y,x.z),f.push(0,I,0),w.x=z*.5+.5,w.y=q*.5*I+.5,d.push(w.x,w.y),g++}for(let B=0;B<s;B++){let N=R+B,P=F+B;v===!0?h.push(P,P+1,N):h.push(P+1,P,N),b+=3}c.addGroup(m,b,v===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tr=class i extends sn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fa=class i extends qe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let E=new A,v=new A,R=new A;for(let w=0;w<e.length;w+=3)d(e[w+0],E),d(e[w+1],v),d(e[w+2],R),l(E,v,R,y)}function l(y,E,v,R){let w=R+1,x=[];for(let b=0;b<=w;b++){x[b]=[];let D=y.clone().lerp(v,b/w),I=E.clone().lerp(v,b/w),F=w-b;for(let B=0;B<=F;B++)B===0&&b===w?x[b][B]=D:x[b][B]=D.clone().lerp(I,B/F)}for(let b=0;b<w;b++)for(let D=0;D<2*(w-b)-1;D++){let I=Math.floor(D/2);D%2===0?(f(x[b][I+1]),f(x[b+1][I]),f(x[b][I])):(f(x[b][I+1]),f(x[b+1][I+1]),f(x[b+1][I]))}}function c(y){let E=new A;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(y),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function h(){let y=new A;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let v=p(y)/2/Math.PI+.5,R=m(y)/Math.PI+.5;o.push(v,1-R)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let E=o[y+0],v=o[y+2],R=o[y+4],w=Math.max(E,v,R),x=Math.min(E,v,R);w>.9&&x<.1&&(E<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,E){let v=y*3;E.x=t[v+0],E.y=t[v+1],E.z=t[v+2]}function g(){let y=new A,E=new A,v=new A,R=new A,w=new it,x=new it,b=new it;for(let D=0,I=0;D<r.length;D+=9,I+=6){y.set(r[D+0],r[D+1],r[D+2]),E.set(r[D+3],r[D+4],r[D+5]),v.set(r[D+6],r[D+7],r[D+8]),w.set(o[I+0],o[I+1]),x.set(o[I+2],o[I+3]),b.set(o[I+4],o[I+5]),R.copy(y).add(E).add(v).divideScalar(3);let F=p(R);_(w,I+0,y,F),_(x,I+2,E,F),_(b,I+4,v,F)}}function _(y,E,v,R){R<0&&y.x===1&&(o[E]=y.x-1),v.x===0&&v.z===0&&(o[E]=R/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Oa=class i extends Fa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new it:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new A,s=[],r=[],o=[],a=new A,l=new we;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},lo=class extends ri{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new it){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Tc=class extends lo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Td(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var vp=new A,Mp=new A,Bu=new Td,zu=new Td,ku=new Td,co=class extends ri{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Mp.subVectors(s[0],s[1]).add(s[0]),c=Mp);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(vp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Bu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,p),zu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,p),ku.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Bu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),zu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ku.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Bu.calc(l),zu.calc(l),ku.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Sp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Pg(i,t){let e=1-i;return e*e*t}function Lg(i,t){return 2*(1-i)*i*t}function Dg(i,t){return i*i*t}function xa(i,t,e,n){return Pg(i,t)+Lg(i,e)+Dg(i,n)}function Ng(i,t){let e=1-i;return e*e*e*t}function Ug(i,t){let e=1-i;return 3*e*e*i*t}function Fg(i,t){return 3*(1-i)*i*i*t}function Og(i,t){return i*i*i*t}function _a(i,t,e,n,s){return Ng(i,t)+Ug(i,e)+Fg(i,n)+Og(i,s)}var Ba=class extends ri{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_a(t,s.x,r.x,o.x,a.x),_a(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wc=class extends ri{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_a(t,s.x,r.x,o.x,a.x),_a(t,s.y,r.y,o.y,a.y),_a(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},za=class extends ri{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ac=class extends ri{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends ri{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xa(t,s.x,r.x,o.x),xa(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends ri{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xa(t,s.x,r.x,o.x),xa(t,s.y,r.y,o.y),xa(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Sp(a,l.x,c.x,h.x,u.x),Sp(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this}},Rc=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:co,CubicBezierCurve:Ba,CubicBezierCurve3:wc,EllipseCurve:lo,LineCurve:za,LineCurve3:Ac,QuadraticBezierCurve:ka,QuadraticBezierCurve3:Ha,SplineCurve:Ga}),Cc=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Rc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Va=class extends Cc{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new za(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ka(this.currentPoint.clone(),new it(t,e),new it(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ba(this.currentPoint.clone(),new it(t,e),new it(n,s),new it(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ga(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new lo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ho=class extends Va{constructor(t){super(t),this.uuid=Ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Va().fromJSON(s))}return this}};function Bg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Mm(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Vg(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Wa(r,o,e,a,l,c,0),o}function Mm(i,t,e,n,s){let r;if(s===tx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=bp(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=bp(o/n|0,i[o],i[o+1],r);return r&&uo(r,r.next)&&(qa(r),r=r.next),r}function er(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(uo(e,e.next)||Xe(e.prev,e,e.next)===0)){if(qa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Wa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&$g(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?kg(i,n,s,r):zg(i)){t.push(l.i,i.i,c.i),qa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Hg(er(i),t),Wa(i,t,e,n,s,r,2)):o===2&&Gg(i,t,e,n,s,r):Wa(er(i),t,e,n,s,r,1);break}}}function zg(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&ma(s,a,r,l,o,c,g.x,g.y)&&Xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function kg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Xe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),_=Math.max(a,l,c),p=Math.max(h,u,f),m=qu(d,g,t,e,n),y=qu(_,p,t,e,n),E=i.prevZ,v=i.nextZ;for(;E&&E.z>=m&&v&&v.z<=y;){if(E.x>=d&&E.x<=_&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&ma(a,h,l,u,c,f,E.x,E.y)&&Xe(E.prev,E,E.next)>=0||(E=E.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&ma(a,h,l,u,c,f,v.x,v.y)&&Xe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;E&&E.z>=m;){if(E.x>=d&&E.x<=_&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&ma(a,h,l,u,c,f,E.x,E.y)&&Xe(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&ma(a,h,l,u,c,f,v.x,v.y)&&Xe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Hg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!uo(n,s)&&bm(n,e,e.next,s)&&Xa(n,s)&&Xa(s,n)&&(t.push(n.i,e.i,s.i),qa(e),qa(e.next),e=i=s),e=e.next}while(e!==i);return er(e)}function Gg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Kg(o,a)){let l=Em(o,a);o=er(o,o.next),l=er(l,l.next),Wa(o,t,e,n,s,r,0),Wa(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Vg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Mm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Jg(c))}s.sort(Wg);for(let r=0;r<s.length;r++)e=Xg(s[r],e);return e}function Wg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Xg(i,t){let e=qg(i,t);if(!e)return t;let n=Em(e,i);return er(n,n.next),er(e,e.next)}function qg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(uo(i,e))return e;do{if(uo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Sm(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Xa(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Yg(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Yg(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function $g(i,t,e,n){let s=i;do s.z===0&&(s.z=qu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Zg(s)}function Zg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function qu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Jg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Sm(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ma(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Sm(i,t,e,n,s,r,o,a)}function Kg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Qg(i,t)&&(Xa(i,t)&&Xa(t,i)&&jg(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||uo(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function uo(i,t){return i.x===t.x&&i.y===t.y}function bm(i,t,e,n){let s=rc(Xe(i,t,e)),r=rc(Xe(i,t,n)),o=rc(Xe(e,n,i)),a=rc(Xe(e,n,t));return!!(s!==r&&o!==a||s===0&&sc(i,e,t)||r===0&&sc(i,n,t)||o===0&&sc(e,i,n)||a===0&&sc(e,t,n))}function sc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function rc(i){return i>0?1:i<0?-1:0}function Qg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&bm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Xa(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function jg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Em(i,t){let e=Yu(i.i,i.x,i.y),n=Yu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bp(i,t,e,n){let s=Yu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var $u=class{static triangulate(t,e,n=2){return Bg(t,e,n)}},js=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ep(t),Tp(n,t);let o=t.length;e.forEach(Ep);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Tp(n,e[l]);let a=$u.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ep(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Tp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ya=class i extends qe{constructor(t=new ho([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:ex,E,v=!1,R,w,x,b;if(m){E=m.getSpacedPoints(h),v=!0,f=!1;let tt=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(h,tt),w=new A,x=new A,b=new A}f||(p=0,d=0,g=0,_=0);let D=a.extractPoints(c),I=D.shape,F=D.holes;if(!js.isClockWise(I)){I=I.reverse();for(let tt=0,dt=F.length;tt<dt;tt++){let ct=F[tt];js.isClockWise(ct)&&(F[tt]=ct.reverse())}}function N(tt){let ct=10000000000000001e-36,wt=tt[0];for(let yt=1;yt<=tt.length;yt++){let Qt=yt%tt.length,Ut=tt[Qt],ce=Ut.x-wt.x,ue=Ut.y-wt.y,Me=ce*ce+ue*ue,O=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(wt.x),Math.abs(wt.y)),tn=ct*O*O;if(Me<=tn){tt.splice(Qt,1),yt--;continue}wt=Ut}}N(I),F.forEach(N);let P=F.length,z=I;for(let tt=0;tt<P;tt++){let dt=F[tt];I=I.concat(dt)}function q(tt,dt,ct){return dt||Wt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(dt,ct)}let V=I.length;function st(tt,dt,ct){let wt,yt,Qt,Ut=tt.x-dt.x,ce=tt.y-dt.y,ue=ct.x-tt.x,Me=ct.y-tt.y,O=Ut*Ut+ce*ce,tn=Ut*Me-ce*ue;if(Math.abs(tn)>Number.EPSILON){let se=Math.sqrt(O),Pe=Math.sqrt(ue*ue+Me*Me),gt=dt.x-ce/se,$e=dt.y+Ut/se,kt=ct.x-Me/Pe,$t=ct.y+ue/Pe,C=((kt-gt)*Me-($t-$e)*ue)/(Ut*Me-ce*ue);wt=gt+Ut*C-tt.x,yt=$e+ce*C-tt.y;let M=wt*wt+yt*yt;if(M<=2)return new it(wt,yt);Qt=Math.sqrt(M/2)}else{let se=!1;Ut>Number.EPSILON?ue>Number.EPSILON&&(se=!0):Ut<-Number.EPSILON?ue<-Number.EPSILON&&(se=!0):Math.sign(ce)===Math.sign(Me)&&(se=!0),se?(wt=-ce,yt=Ut,Qt=Math.sqrt(O)):(wt=Ut,yt=ce,Qt=Math.sqrt(O/2))}return new it(wt/Qt,yt/Qt)}let W=[];for(let tt=0,dt=z.length,ct=dt-1,wt=tt+1;tt<dt;tt++,ct++,wt++)ct===dt&&(ct=0),wt===dt&&(wt=0),W[tt]=st(z[tt],z[ct],z[wt]);let J=[],et,Rt=W.concat();for(let tt=0,dt=P;tt<dt;tt++){let ct=F[tt];et=[];for(let wt=0,yt=ct.length,Qt=yt-1,Ut=wt+1;wt<yt;wt++,Qt++,Ut++)Qt===yt&&(Qt=0),Ut===yt&&(Ut=0),et[wt]=st(ct[wt],ct[Qt],ct[Ut]);J.push(et),Rt=Rt.concat(et)}let Gt;if(p===0)Gt=js.triangulateShape(z,F);else{let tt=[],dt=[];for(let ct=0;ct<p;ct++){let wt=ct/p,yt=d*Math.cos(wt*Math.PI/2),Qt=g*Math.sin(wt*Math.PI/2)+_;for(let Ut=0,ce=z.length;Ut<ce;Ut++){let ue=q(z[Ut],W[Ut],Qt);zt(ue.x,ue.y,-yt),wt===0&&tt.push(ue)}for(let Ut=0,ce=P;Ut<ce;Ut++){let ue=F[Ut];et=J[Ut];let Me=[];for(let O=0,tn=ue.length;O<tn;O++){let se=q(ue[O],et[O],Qt);zt(se.x,se.y,-yt),wt===0&&Me.push(se)}wt===0&&dt.push(Me)}}Gt=js.triangulateShape(tt,dt)}let $=Gt.length,vt=g+_;for(let tt=0;tt<V;tt++){let dt=f?q(I[tt],Rt[tt],vt):I[tt];v?(x.copy(R.normals[0]).multiplyScalar(dt.x),w.copy(R.binormals[0]).multiplyScalar(dt.y),b.copy(E[0]).add(x).add(w),zt(b.x,b.y,b.z)):zt(dt.x,dt.y,0)}for(let tt=1;tt<=h;tt++)for(let dt=0;dt<V;dt++){let ct=f?q(I[dt],Rt[dt],vt):I[dt];v?(x.copy(R.normals[tt]).multiplyScalar(ct.x),w.copy(R.binormals[tt]).multiplyScalar(ct.y),b.copy(E[tt]).add(x).add(w),zt(b.x,b.y,b.z)):zt(ct.x,ct.y,u/h*tt)}for(let tt=p-1;tt>=0;tt--){let dt=tt/p,ct=d*Math.cos(dt*Math.PI/2),wt=g*Math.sin(dt*Math.PI/2)+_;for(let yt=0,Qt=z.length;yt<Qt;yt++){let Ut=q(z[yt],W[yt],wt);zt(Ut.x,Ut.y,u+ct)}for(let yt=0,Qt=F.length;yt<Qt;yt++){let Ut=F[yt];et=J[yt];for(let ce=0,ue=Ut.length;ce<ue;ce++){let Me=q(Ut[ce],et[ce],wt);v?zt(Me.x,Me.y+E[h-1].y,E[h-1].x+ct):zt(Me.x,Me.y,u+ct)}}}Ct(),Bt();function Ct(){let tt=s.length/3;if(f){let dt=0,ct=V*dt;for(let wt=0;wt<$;wt++){let yt=Gt[wt];Fe(yt[2]+ct,yt[1]+ct,yt[0]+ct)}dt=h+p*2,ct=V*dt;for(let wt=0;wt<$;wt++){let yt=Gt[wt];Fe(yt[0]+ct,yt[1]+ct,yt[2]+ct)}}else{for(let dt=0;dt<$;dt++){let ct=Gt[dt];Fe(ct[2],ct[1],ct[0])}for(let dt=0;dt<$;dt++){let ct=Gt[dt];Fe(ct[0]+V*h,ct[1]+V*h,ct[2]+V*h)}}n.addGroup(tt,s.length/3-tt,0)}function Bt(){let tt=s.length/3,dt=0;Mt(z,dt),dt+=z.length;for(let ct=0,wt=F.length;ct<wt;ct++){let yt=F[ct];Mt(yt,dt),dt+=yt.length}n.addGroup(tt,s.length/3-tt,1)}function Mt(tt,dt){let ct=tt.length;for(;--ct>=0;){let wt=ct,yt=ct-1;yt<0&&(yt=tt.length-1);for(let Qt=0,Ut=h+p*2;Qt<Ut;Qt++){let ce=V*Qt,ue=V*(Qt+1),Me=dt+wt+ce,O=dt+yt+ce,tn=dt+yt+ue,se=dt+wt+ue;Vt(Me,O,tn,se)}}}function zt(tt,dt,ct){l.push(tt),l.push(dt),l.push(ct)}function Fe(tt,dt,ct){ie(tt),ie(dt),ie(ct);let wt=s.length/3,yt=y.generateTopUV(n,s,wt-3,wt-2,wt-1);le(yt[0]),le(yt[1]),le(yt[2])}function Vt(tt,dt,ct,wt){ie(tt),ie(dt),ie(wt),ie(dt),ie(ct),ie(wt);let yt=s.length/3,Qt=y.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);le(Qt[0]),le(Qt[1]),le(Qt[3]),le(Qt[1]),le(Qt[2]),le(Qt[3])}function ie(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function le(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return nx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Rc[s.type]().fromJSON(s)),new i(n,t.options)}},ex={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new it(r,o),new it(a,l),new it(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new it(o,1-l),new it(c,1-u),new it(f,1-g),new it(_,1-m)]:[new it(a,1-l),new it(h,1-u),new it(d,1-g),new it(p,1-m)]}};function nx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var $a=class i extends Fa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},oi=class i extends qe{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=re(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new A,f=new it,d=new A,g=new A,_=new A,p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-p,d.z=m*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let y=0;y<=e;y++){let E=n+y*h*s,v=Math.sin(E),R=Math.cos(E);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*v,u.y=t[w].y,u.z=t[w].x*R,o.push(u.x,u.y,u.z),f.x=y/e,f.y=w/(t.length-1),a.push(f.x,f.y);let x=l[3*w+0]*v,b=l[3*w+1],D=l[3*w+0]*R;c.push(x,b,D)}}for(let y=0;y<e;y++)for(let E=0;E<t.length-1;E++){let v=E+y*t.length,R=v,w=v+t.length,x=v+t.length+1,b=v+1;r.push(R,w,b),r.push(x,b,w)}this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Xn=class i extends qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let y=m*f-o;for(let E=0;E<c;E++){let v=E*u-r;g.push(v,-y,0),_.push(0,0,1),p.push(E/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let E=y+c*m,v=y+c*(m+1),R=y+1+c*(m+1),w=y+1+c*m;d.push(E,v,w),d.push(v,R,w)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},fo=class i extends qe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new A,g=new it;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let m=r+p/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){let p=_*(n+1);for(let m=0;m<n;m++){let y=m+p,E=y,v=y+n+1,R=y+n+2,w=y+1;a.push(E,v,w),a.push(v,R,w)}}this.setIndex(a),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var gn=class i extends qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new A,f=new A,d=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let y=[],E=m/n,v=o+E*a,R=t*Math.cos(v),w=Math.sqrt(t*t-R*R),x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let D=b/e,I=s+D*r;u.x=-w*Math.cos(I),u.y=R,u.z=w*Math.sin(I),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(D+x,1-E),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let E=h[m][y+1],v=h[m][y],R=h[m+1][y],w=h[m+1][y+1];(m!==0||o>0)&&d.push(E,v,w),(m!==n-1||l<Math.PI)&&d.push(v,R,w)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var bi=class i extends qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new A,d=new A,g=new A;for(let _=0;_<=n;_++){let p=o+_/n*a;for(let m=0;m<=s;m++){let y=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(y),d.y=(t+e*Math.cos(p))*Math.sin(y),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,y=(s+1)*(_-1)+p-1,E=(s+1)*(_-1)+p,v=(s+1)*_+p;l.push(m,y,v),l.push(y,E,v)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Za=class i extends qe{constructor(t=new Ha(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,l=new A,c=new it,h=new A,u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(d,2));function _(){for(let E=0;E<e;E++)p(E);p(r===!1?e:0),y(),m()}function p(E){h=t.getPointAt(E/e,h);let v=o.normals[E],R=o.binormals[E];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,b=Math.sin(x),D=-Math.cos(x);l.x=D*v.x+b*R.x,l.y=D*v.y+b*R.y,l.z=D*v.z+b*R.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let E=1;E<=e;E++)for(let v=1;v<=s;v++){let R=(s+1)*(E-1)+(v-1),w=(s+1)*E+(v-1),x=(s+1)*E+v,b=(s+1)*(E-1)+v;g.push(R,w,b),g.push(w,x,b)}}function y(){for(let E=0;E<=e;E++)for(let v=0;v<=s;v++)c.x=E/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Rc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ar(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(wp(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(wp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Nn(i){let t={};for(let e=0;e<i.length;e++){let n=ar(i[e]);for(let s in n)t[s]=n[s]}return t}function wp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ix(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Tm={clone:ar,merge:Nn},sx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ni=class extends ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sx,this.fragmentShader=rx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=ix(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new it().fromArray(s.value);break;case"v3":this.uniforms[n].value=new A().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new we().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ic=class extends Ni{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nr=class extends ns{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lh,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Pc=class extends ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lc=class extends ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Rs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dc=class extends Rs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vu,endingEnd:Vu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wu:r=t,a=2*e-n;break;case Xu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wu:o=t,l=2*n-e;break;case Xu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,m=-f*p+2*f*_-f*g,y=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,E=(-1-d)*p+(1.5+d)*_+.5*g,v=d*p-d*_;for(let R=0;R!==a;++R)r[R]=m*o[h+R]+y*o[c+R]+E*o[l+R]+v*o[u+R];return r}},Nc=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Uc=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fc=class extends Rs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),_=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*_+o[l+p]*g;return r}let f=a*2,d=t-1;for(let g=0;g!==a;++g){let _=o[c+g],p=o[l+g],m=d*f+g*2,y=u[m],E=u[m+1],v=t*f+g*2,R=h[v],w=h[v+1],x=ax(n,e,y,R,s);r[g]=wm(x,_,E,w,p)}return r}};function wm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ox(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ax(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=wm(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ox(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ai=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zr(e,this.TimeBufferType),this.values=Zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zr(t.times,Array),values:Zr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),oc(t.settings)&&(n.settings={inTangents:Zr(t.settings.inTangents,Array),outTangents:Zr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ya:e=this.InterpolantFactoryMethodDiscrete;break;case yc:e=this.InterpolantFactoryMethodLinear;break;case cc:e=this.InterpolantFactoryMethodSmooth;break;case Gu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return yc;case this.InterpolantFactoryMethodSmooth:return cc;case this.InterpolantFactoryMethodBezier:return Gu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;oc(this.settings)&&(Ap(this.settings.inTangents,t),Ap(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;oc(this.settings)&&(Rp(this.settings.inTangents,t),Rp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Wt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&hg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,oc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ap(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Rp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=yc;var Cs=class extends ai{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=ya;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};Oc.prototype.ValueTypeName="color";var Bc=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};Bc.prototype.ValueTypeName="number";var zc=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ii.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ja=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new zc(this.times,this.values,this.getValueSize(),t)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends ai{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=ya;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};kc.prototype.ValueTypeName="vector";var Hc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Am=new Hc,Gc=class{constructor(t){this.manager=t!==void 0?t:Am,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var po=class extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ka=class extends po{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Hu=new we,Cp=new A,Ip=new A,Qa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ws,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cp),Ip.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ip),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Hu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Hu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===to||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Hu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ac=new A,lc=new ii,Ii=new A,ja=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ac,lc,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,lc,Ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ac,lc,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,lc,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bs=new A,Pp=new it,Lp=new it,Dn=class extends ja{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(gu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,Pp,Lp),e.subVectors(Lp,Pp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zu=class extends Qa{constructor(){super(new Dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ea*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},mo=class extends po{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Zu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var tl=class extends ja{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ju=class extends Qa{constructor(){super(new tl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},go=class extends po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Ju}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Jr=-90,Kr=1,xo=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(Jr,Kr,t,e);s.layers=this.layers,this.add(s);let r=new Dn(Jr,Kr,t,e);r.layers=this.layers,this.add(r);let o=new Dn(Jr,Kr,t,e);o.layers=this.layers,this.add(o);let a=new Dn(Jr,Kr,t,e);a.layers=this.layers,this.add(a);let l=new Dn(Jr,Kr,t,e);l.layers=this.layers,this.add(l);let c=new Dn(Jr,Kr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===to)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Vc=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ad="\\[\\]\\.:\\/",lx=new RegExp("["+Ad+"]","g"),Rd="[^"+Ad+"]",cx="[^"+Ad.replace("\\.","")+"]",hx=/((?:WC+[\/:])*)/.source.replace("WC",Rd),ux=/(WCOD+)?/.source.replace("WCOD",cx),dx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rd),fx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rd),px=new RegExp("^"+hx+ux+dx+fx+"$"),mx=["material","materials","bones","map"],Ku=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lx,"")}static parseTrackName(t){let e=px.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=Ku;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XS=new Float32Array(1);var Dp=new we,el=class{constructor(t,e,n=0,s=1/0){this.ray=new Ia(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new io,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Wt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Dp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dp),this}intersectObject(t,e=!0,n=[]){return Qu(t,this,n,e),n.sort(Np),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Qu(t[s],this,n,e);return n.sort(Np),n}};function Np(i,t){return i.distance-t.distance}function Qu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Qu(r[o],t,e,!0)}}var Nd=class Nd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Nd.prototype.isMatrix2=!0;var ju=Nd;function Cd(i,t,e,n){let s=gx(n);switch(e){case _d:return i*t;case Qc:return i*t/s.components*s.byteLength;case jc:return i*t/s.components*s.byteLength;case Ls:return i*t*2/s.components*s.byteLength;case th:return i*t*2/s.components*s.byteLength;case yd:return i*t*3/s.components*s.byteLength;case wi:return i*t*4/s.components*s.byteLength;case eh:return i*t*4/s.components*s.byteLength;case rl:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case al:case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ih:case rh:return Math.max(i,16)*Math.max(t,8)/4;case nh:case sh:return Math.max(i,8)*Math.max(t,8)/2;case oh:case ah:case ch:case hh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lh:case cl:case uh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ph:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case mh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _h:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Eh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Th:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wh:case Ah:case Rh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ch:case Ih:return Math.ceil(i/4)*Math.ceil(t/4)*8;case hl:case Ph:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gx(i){switch(i){case qn:case pd:return{byteLength:1,components:1};case Mo:case md:case Ti:return{byteLength:2,components:1};case Jc:case Kc:return{byteLength:2,components:4};case Ei:case Zc:case fi:return{byteLength:4,components:1};case gd:case xd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Zm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _x(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var yx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vx=`#ifdef USE_ALPHAHASH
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
#endif`,Mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tx=`#ifdef USE_AOMAP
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
#endif`,wx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ax=`#ifdef USE_BATCHING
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
#endif`,Rx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ix=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lx=`#ifdef USE_IRIDESCENCE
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
#endif`,Dx=`#ifdef USE_BUMPMAP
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
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gx=`#define PI 3.141592653589793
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
} // validated`,Vx=`vec3 transformedNormal = objectNormal;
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
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$x="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r_=`#ifdef USE_GRADIENTMAP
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
}`,o_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,h_=`#ifdef USE_ENVMAP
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
#endif`,u_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m_=`PhysicalMaterial material;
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
#endif`,g_=`uniform sampler2D dfgLUT;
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
}`,x_=`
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
#endif`,__=`#if defined( RE_IndirectDiffuse )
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
#endif`,y_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,M_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R_=`#if defined( USE_POINTS_UV )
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
#endif`,C_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L_=`#if defined( USE_MORPHCOLORS )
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
#endif`,D_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N_=`#ifdef USE_MORPHTARGETS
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
#endif`,U_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,H_=`#ifdef USE_NORMALMAP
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
#endif`,G_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iy=`float getShadowMask() {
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
}`,sy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ry=`#ifdef USE_SKINNING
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
#endif`,oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ay=`#ifdef USE_SKINNING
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
#endif`,ly=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,fy=`#ifdef USE_TRANSMISSION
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yy=`uniform sampler2D t2D;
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`uniform float backgroundBlurriness;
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
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,by=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ey=`#include <common>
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
}`,Ty=`#if DEPTH_PACKING == 3200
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
}`,wy=`#define DISTANCE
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
}`,Ay=`#define DISTANCE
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`uniform float scale;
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
}`,Py=`uniform vec3 diffuse;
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
}`,Ly=`#include <common>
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Ny=`#define LAMBERT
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
}`,Uy=`#define LAMBERT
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
}`,Fy=`#define MATCAP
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
}`,Oy=`#define MATCAP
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
}`,By=`#define NORMAL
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
}`,zy=`#define NORMAL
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
}`,ky=`#define PHONG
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
}`,Hy=`#define PHONG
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
}`,Gy=`#define STANDARD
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
}`,Vy=`#define STANDARD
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
}`,Wy=`#define TOON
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
}`,Xy=`#define TOON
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
}`,qy=`uniform float size;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,$y=`#include <common>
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
}`,Zy=`uniform vec3 color;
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
}`,Jy=`uniform float rotation;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:yx,alphahash_pars_fragment:vx,alphamap_fragment:Mx,alphamap_pars_fragment:Sx,alphatest_fragment:bx,alphatest_pars_fragment:Ex,aomap_fragment:Tx,aomap_pars_fragment:wx,batching_pars_vertex:Ax,batching_vertex:Rx,begin_vertex:Cx,beginnormal_vertex:Ix,bsdfs:Px,iridescence_fragment:Lx,bumpmap_pars_fragment:Dx,clipping_planes_fragment:Nx,clipping_planes_pars_fragment:Ux,clipping_planes_pars_vertex:Fx,clipping_planes_vertex:Ox,color_fragment:Bx,color_pars_fragment:zx,color_pars_vertex:kx,color_vertex:Hx,common:Gx,defaultnormal_vertex:Vx,displacementmap_pars_vertex:Wx,displacementmap_vertex:Xx,emissivemap_fragment:qx,emissivemap_pars_fragment:Yx,colorspace_fragment:$x,colorspace_pars_fragment:Zx,envmap_fragment:Jx,envmap_common_pars_fragment:Kx,envmap_pars_fragment:Qx,envmap_pars_vertex:jx,envmap_physical_pars_fragment:h_,envmap_vertex:t_,fog_vertex:e_,fog_pars_vertex:n_,fog_fragment:i_,fog_pars_fragment:s_,gradientmap_pars_fragment:r_,lightmap_pars_fragment:o_,lights_lambert_fragment:a_,lights_lambert_pars_fragment:l_,lights_pars_begin:c_,lights_toon_fragment:u_,lights_toon_pars_fragment:d_,lights_phong_fragment:f_,lights_phong_pars_fragment:p_,lights_physical_fragment:m_,lights_physical_pars_fragment:g_,lights_fragment_begin:x_,lights_fragment_maps:__,lights_fragment_end:y_,lightprobes_pars_fragment:v_,logdepthbuf_fragment:M_,logdepthbuf_pars_fragment:S_,logdepthbuf_pars_vertex:b_,logdepthbuf_vertex:E_,map_fragment:T_,map_pars_fragment:w_,map_particle_fragment:A_,map_particle_pars_fragment:R_,metalnessmap_fragment:C_,metalnessmap_pars_fragment:I_,morphinstance_vertex:P_,morphcolor_vertex:L_,morphnormal_vertex:D_,morphtarget_pars_vertex:N_,morphtarget_vertex:U_,normal_fragment_begin:F_,normal_fragment_maps:O_,normal_pars_fragment:B_,normal_pars_vertex:z_,normal_vertex:k_,normalmap_pars_fragment:H_,clearcoat_normal_fragment_begin:G_,clearcoat_normal_fragment_maps:V_,clearcoat_pars_fragment:W_,iridescence_pars_fragment:X_,opaque_fragment:q_,packing:Y_,premultiplied_alpha_fragment:$_,project_vertex:Z_,dithering_fragment:J_,dithering_pars_fragment:K_,roughnessmap_fragment:Q_,roughnessmap_pars_fragment:j_,shadowmap_pars_fragment:ty,shadowmap_pars_vertex:ey,shadowmap_vertex:ny,shadowmask_pars_fragment:iy,skinbase_vertex:sy,skinning_pars_vertex:ry,skinning_vertex:oy,skinnormal_vertex:ay,specularmap_fragment:ly,specularmap_pars_fragment:cy,tonemapping_fragment:hy,tonemapping_pars_fragment:uy,transmission_fragment:dy,transmission_pars_fragment:fy,uv_pars_fragment:py,uv_pars_vertex:my,uv_vertex:gy,worldpos_vertex:xy,background_vert:_y,background_frag:yy,backgroundCube_vert:vy,backgroundCube_frag:My,cube_vert:Sy,cube_frag:by,depth_vert:Ey,depth_frag:Ty,distance_vert:wy,distance_frag:Ay,equirect_vert:Ry,equirect_frag:Cy,linedashed_vert:Iy,linedashed_frag:Py,meshbasic_vert:Ly,meshbasic_frag:Dy,meshlambert_vert:Ny,meshlambert_frag:Uy,meshmatcap_vert:Fy,meshmatcap_frag:Oy,meshnormal_vert:By,meshnormal_frag:zy,meshphong_vert:ky,meshphong_frag:Hy,meshphysical_vert:Gy,meshphysical_frag:Vy,meshtoon_vert:Wy,meshtoon_frag:Xy,points_vert:qy,points_frag:Yy,shadow_vert:$y,shadow_frag:Zy,sprite_vert:Jy,sprite_frag:Ky},bt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Oi={basic:{uniforms:Nn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Nn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Nn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Nn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Nn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new qt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Nn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Nn([bt.points,bt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Nn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Nn([bt.common,bt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Nn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Nn([bt.sprite,bt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:Nn([bt.common,bt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:Nn([bt.lights,bt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Oi.physical={uniforms:Nn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Nh={r:0,b:0,g:0},Qy=new we,Jm=new Zt;Jm.set(-1,0,0,0,1,0,0,0,1);function jy(i,t,e,n,s,r){let o=new qt(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){let v=y.backgroundBlurriness>0;E=t.get(E,v)}return E}function g(y){let E=!1,v=d(y);v===null?p(o,a):v&&v.isColor&&(p(v,1),E=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,E){let v=d(E);v&&v.isCubeTexture?(c===void 0&&(c=new mn(new He(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:ar(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qy.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jm),c.material.toneMapped=pe.getTransfer(v.colorSpace)!==Te,(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new mn(new Xn(2,2),new Ni({name:"BackgroundMaterial",uniforms:ar(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=pe.getTransfer(v.colorSpace)!==Te,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,E){y.getRGB(Nh,wd(i)),e.buffers.color.setClear(Nh.r,Nh.g,Nh.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,E=1){o.set(y),a=E,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:g,addToRenderList:_,dispose:m}}function tv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(F,B,N,P,z){let q=!1,V=u(F,P,N,B);r!==V&&(r=V,c(r.object)),q=d(F,P,N,z),q&&g(F,P,N,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(F,B,N,P),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,B,N,P){let z=P.wireframe===!0,q=n[B.id];q===void 0&&(q={},n[B.id]=q);let V=F.isInstancedMesh===!0?F.id:0,st=q[V];st===void 0&&(st={},q[V]=st);let W=st[N.id];W===void 0&&(W={},st[N.id]=W);let J=W[z];return J===void 0&&(J=f(l()),W[z]=J),J}function f(F){let B=[],N=[],P=[];for(let z=0;z<e;z++)B[z]=0,N[z]=0,P[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:N,attributeDivisors:P,object:F,attributes:{},index:null}}function d(F,B,N,P){let z=r.attributes,q=B.attributes,V=0,st=N.getAttributes();for(let W in st)if(st[W].location>=0){let et=z[W],Rt=q[W];if(Rt===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(Rt=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(Rt=F.instanceColor)),et===void 0||et.attribute!==Rt||Rt&&et.data!==Rt.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function g(F,B,N,P){let z={},q=B.attributes,V=0,st=N.getAttributes();for(let W in st)if(st[W].location>=0){let et=q[W];et===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(et=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(et=F.instanceColor));let Rt={};Rt.attribute=et,et&&et.data&&(Rt.data=et.data),z[W]=Rt,V++}r.attributes=z,r.attributesNum=V,r.index=P}function _(){let F=r.newAttributes;for(let B=0,N=F.length;B<N;B++)F[B]=0}function p(F){m(F,0)}function m(F,B){let N=r.newAttributes,P=r.enabledAttributes,z=r.attributeDivisors;N[F]=1,P[F]===0&&(i.enableVertexAttribArray(F),P[F]=1),z[F]!==B&&(i.vertexAttribDivisor(F,B),z[F]=B)}function y(){let F=r.newAttributes,B=r.enabledAttributes;for(let N=0,P=B.length;N<P;N++)B[N]!==F[N]&&(i.disableVertexAttribArray(N),B[N]=0)}function E(F,B,N,P,z,q,V){V===!0?i.vertexAttribIPointer(F,B,N,z,q):i.vertexAttribPointer(F,B,N,P,z,q)}function v(F,B,N,P){_();let z=P.attributes,q=N.getAttributes(),V=B.defaultAttributeValues;for(let st in q){let W=q[st];if(W.location>=0){let J=z[st];if(J===void 0&&(st==="instanceMatrix"&&F.instanceMatrix&&(J=F.instanceMatrix),st==="instanceColor"&&F.instanceColor&&(J=F.instanceColor)),J!==void 0){let et=J.normalized,Rt=J.itemSize,Gt=t.get(J);if(Gt===void 0)continue;let $=Gt.buffer,vt=Gt.type,Ct=Gt.bytesPerElement,Bt=vt===i.INT||vt===i.UNSIGNED_INT||J.gpuType===Zc;if(J.isInterleavedBufferAttribute){let Mt=J.data,zt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Fe=J.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Vt=0;Vt<W.locationSize;Vt++)m(W.location+Vt,Mt.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Vt=0;Vt<W.locationSize;Vt++)p(W.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Vt=0;Vt<W.locationSize;Vt++)E(W.location+Vt,Rt/W.locationSize,vt,et,zt*Ct,(Fe+Rt/W.locationSize*Vt)*Ct,Bt)}else{if(J.isInstancedBufferAttribute){for(let Mt=0;Mt<W.locationSize;Mt++)m(W.location+Mt,J.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Mt=0;Mt<W.locationSize;Mt++)p(W.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Mt=0;Mt<W.locationSize;Mt++)E(W.location+Mt,Rt/W.locationSize,vt,et,Rt*Ct,Rt/W.locationSize*Mt*Ct,Bt)}}else if(V!==void 0){let et=V[st];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(W.location,et);break;case 3:i.vertexAttrib3fv(W.location,et);break;case 4:i.vertexAttrib4fv(W.location,et);break;default:i.vertexAttrib1fv(W.location,et)}}}}y()}function R(){D();for(let F in n){let B=n[F];for(let N in B){let P=B[N];for(let z in P){let q=P[z];for(let V in q)h(q[V].object),delete q[V];delete P[z]}}delete n[F]}}function w(F){if(n[F.id]===void 0)return;let B=n[F.id];for(let N in B){let P=B[N];for(let z in P){let q=P[z];for(let V in q)h(q[V].object),delete q[V];delete P[z]}}delete n[F.id]}function x(F){for(let B in n){let N=n[B];for(let P in N){let z=N[P];if(z[F.id]===void 0)continue;let q=z[F.id];for(let V in q)h(q[V].object),delete q[V];delete z[F.id]}}}function b(F){for(let B in n){let N=n[B],P=F.isInstancedMesh===!0?F.id:0,z=N[P];if(z!==void 0){for(let q in z){let V=z[q];for(let st in V)h(V[st].object),delete V[st];delete z[q]}delete N[P],Object.keys(N).length===0&&delete n[B]}}}function D(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function ev(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function nv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==wi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===Ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==qn&&x!==fi&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:v,maxSamples:R,samples:w}}function iv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ni,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,E=y*4,v=m.clippingState||null;l.value=v,v=h(g,f,E,d);for(let R=0;R!==E;++R)v[R]=e[R];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,v=d;E!==_;++E,v+=4)o.copy(u[E]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var fl=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new He(5,5,5),r=new Ni({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:ir});r.uniforms.tEquirect.value=e;let o=new mn(s,r),a=e.minFilter;return e.minFilter===os&&(e.minFilter=zn),new xo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Rm=256,sv=3,rv=20,Km=256,Qm=16,ov=3,av=new A,lv=new qt,bo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xo(1,10,null),this._boxMesh=new mn(new He(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=av}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(lv));let p=new xo(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Im(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rm,gm(t))}_fromTexture(t,e){t.mapping===rr||t.mapping===vo?this._setSize(t.image.length===0?Rm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Cm(t,!1,!1),n=Math.log2(t)-sv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===rr||t.mapping===vo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Im()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cv(),this._integrationMaterial=hv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ov)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Km*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=uv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Cm(i,t,e){return new fl(i,{minFilter:os,generateMipmaps:t,type:Ti,colorSpace:va,depthBuffer:e})}function pl(i,t,e){return new Ni({name:i,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:Gn,blending:ir,depthTest:!1,depthWrite:!1})}function cv(){return pl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Km}u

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
	`)}function hv(){return pl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qm}},`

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
	`)}function uv(){return pl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rv}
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
	`)}function Im(){return pl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pm(){return pl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function dv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===qc||d===Yc)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let _=new fl(g.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===qc||d===Yc,_=d===rr||d===vo;if(g||_){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new bo(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return g&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new bo(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===qc?f.mapping=rr:d===Yc&&(f.mapping=vo),f}function l(f){let d=0,g=6;for(let _=0;_<g;_++)f[_]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function fv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ga("WebGLRenderer: "+n+" extension not supported."),s}}}function pv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function u(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=_!==null?_.array.length:p.array.length/3-1,E=p.count>=65535?Aa:wa,v=new E(Math.ceil(y/3)*6,1),R=v.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,D=0;b<y;b+=3){let I=x[b+0],F=x[b+1],B=x[b+2];R[D++]=I,R[D++]=F,R[D++]=F,R[D++]=B,R[D++]=B,R[D++]=I}}else{m=p.version;for(let x=0,b=0;x<y;x+=3){let D=x+0,I=x+1,F=x+2;R[b++]=D,R[b++]=I,R[b++]=I,R[b++]=F,R[b++]=F,R[b++]=D}}v.version=m;let w=r.get(g);w&&t.remove(w),r.set(g,v)}function f(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function mv(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let p=0;p<d;p++)_+=f[p];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function gv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Wt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function xv(i,t,e){let n=new WeakMap,s=new ze;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let D=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],E=0;d===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let v=a.attributes.position.count*E,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*R*4*u),x=new Ta(w,v,R,u);x.type=fi,x.needsUpdate=!0;let b=E*4;for(let I=0;I<u;I++){let F=p[I],B=m[I],N=y[I],P=v*R*4*I;for(let z=0;z<F.count;z++){let q=z*b;d===!0&&(s.fromBufferAttribute(F,z),w[P+q+0]=s.x,w[P+q+1]=s.y,w[P+q+2]=s.z,w[P+q+3]=0),g===!0&&(s.fromBufferAttribute(B,z),w[P+q+4]=s.x,w[P+q+5]=s.y,w[P+q+6]=s.z,w[P+q+7]=0),_===!0&&(s.fromBufferAttribute(N,z),w[P+q+8]=s.x,w[P+q+9]=s.y,w[P+q+10]=s.z,w[P+q+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new it(v,R)},n.set(a,f),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function _v(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var yv={[ad]:"LINEAR_TONE_MAPPING",[ld]:"REINHARD_TONE_MAPPING",[cd]:"CINEON_TONE_MAPPING",[il]:"ACES_FILMIC_TONE_MAPPING",[ud]:"AGX_TONE_MAPPING",[dd]:"NEUTRAL_TONE_MAPPING",[hd]:"CUSTOM_TONE_MAPPING"};function vv(i,t,e,n,s,r){let o=new si(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new qe;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));let u=new Ic({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new mn(h,u),d=new tl(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,y=null,E=[],v=!1;this.setSize=function(R,w){o.setSize(R,w),a!==null&&a.setSize(R,w),l!==null&&l.setSize(R,w);for(let x=0;x<E.length;x++){let b=E[x];b.setSize&&b.setSize(R,w)}},this.setEffects=function(R){E=R,v=E.length>0&&E[0].isRenderPass===!0;let w=o.width,x=o.height;E.length>0&&a===null&&(a=new si(w,x,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new si(w,x,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&E.some(D=>D.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new ss(w,x),r===!0&&(c.format=as,c.type=or)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let D=0;D<E.length;D++){let I=E[D];I.setSize&&I.setSize(w,x),b&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(R,w){if(p||R.toneMapping===Ui&&E.length===0)return!1;if(y=w,w!==null){let x=w.width,b=w.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return v===!1&&R.setRenderTarget(o),m=R.toneMapping,R.toneMapping=Ui,!0},this.hasRenderPass=function(){return v},this.end=function(R,w){R.toneMapping=m,p=!0;let x=o,b=a;for(let D=0;D<E.length;D++){let I=E[D];I.enabled!==!1&&(I.render(R,b,x,w),I.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(g!==R.outputColorSpace||_!==R.toneMapping){g=R.outputColorSpace,_=R.toneMapping,u.defines={},pe.getTransfer(g)===Te&&(u.defines.SRGB_TRANSFER="");let D=yv[_];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(y),R.render(f,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var jm=new kn,t0=new ss(1,1),e0=new Na(1),n0=new Ta,i0=new Sc,s0=new Da,Lm=[],Dm=[],Nm=new Float32Array(16),Um=new Float32Array(9),Fm=new Float32Array(4);function Eo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lm[s];if(r===void 0&&(r=new Float32Array(s),Lm[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oh(i,t){let e=Dm[t];e===void 0&&(e=new Int32Array(t),Dm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function Tv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Fm.set(n),i.uniformMatrix2fv(this.addr,!1,Fm),an(e,n)}}function wv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Um.set(n),i.uniformMatrix3fv(this.addr,!1,Um),an(e,n)}}function Av(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Nm.set(n),i.uniformMatrix4fv(this.addr,!1,Nm),an(e,n)}}function Rv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function Pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function Lv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function Nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function Bh(i){return i.version===0&&(i.compareFunction=Sd,i.needsUpdate=!0),i}function Fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bh(t0):r=jm,e.setTexture2D(t||r,s)}function Ov(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||i0,s)}function Bv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bh(e0):r=s0,e.setTextureCube(t||r,s)}function zv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||n0,s)}function kv(i){switch(i){case 5126:return Mv;case 35664:return Sv;case 35665:return bv;case 35666:return Ev;case 35674:return Tv;case 35675:return wv;case 35676:return Av;case 5124:case 35670:return Rv;case 35667:case 35671:return Cv;case 35668:case 35672:return Iv;case 35669:case 35673:return Pv;case 5125:return Lv;case 36294:return Dv;case 36295:return Nv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Ov;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return zv}}function Hv(i,t){i.uniform1fv(this.addr,t)}function Gv(i,t){let e=Eo(t,this.size,2);i.uniform2fv(this.addr,e)}function Vv(i,t){let e=Eo(t,this.size,3);i.uniform3fv(this.addr,e)}function Wv(i,t){let e=Eo(t,this.size,4);i.uniform4fv(this.addr,e)}function Xv(i,t){let e=Eo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function qv(i,t){let e=Eo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Yv(i,t){let e=Eo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $v(i,t){i.uniform1iv(this.addr,t)}function Zv(i,t){i.uniform2iv(this.addr,t)}function Jv(i,t){i.uniform3iv(this.addr,t)}function Kv(i,t){i.uniform4iv(this.addr,t)}function Qv(i,t){i.uniform1uiv(this.addr,t)}function jv(i,t){i.uniform2uiv(this.addr,t)}function tM(i,t){i.uniform3uiv(this.addr,t)}function eM(i,t){i.uniform4uiv(this.addr,t)}function nM(i,t,e){let n=this.cache,s=t.length,r=Oh(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Bh(t0):o=jm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function iM(i,t,e){let n=this.cache,s=t.length,r=Oh(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||i0,r[o])}function sM(i,t,e){let n=this.cache,s=t.length,r=Oh(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Bh(e0):o=s0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function rM(i,t,e){let n=this.cache,s=t.length,r=Oh(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||n0,r[o])}function oM(i){switch(i){case 5126:return Hv;case 35664:return Gv;case 35665:return Vv;case 35666:return Wv;case 35674:return Xv;case 35675:return qv;case 35676:return Yv;case 5124:case 35670:return $v;case 35667:case 35671:return Zv;case 35668:case 35672:return Jv;case 35669:case 35673:return Kv;case 5125:return Qv;case 36294:return jv;case 36295:return tM;case 36296:return eM;case 35678:case 36198:case 36298:case 36306:case 35682:return nM;case 35679:case 36299:case 36307:return iM;case 35680:case 36300:case 36308:case 36293:return sM;case 36289:case 36303:case 36311:case 36292:return rM}}var Od=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kv(e.type)}},Bd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=oM(e.type)}},zd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ud=/(\w+)(\])?(\[|\.)?/g;function Om(i,t){i.seq.push(t),i.map[t.id]=t}function aM(i,t,e){let n=i.name,s=n.length;for(Ud.lastIndex=0;;){let r=Ud.exec(n),o=Ud.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Om(e,c===void 0?new Od(a,i,t):new Bd(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new zd(a),Om(e,u)),e=u}}}var So=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);aM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Bm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var lM=37297,cM=0;function hM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var zm=new Zt;function uM(i){pe._getMatrix(zm,pe.workingColorSpace,i);let t=`mat3( ${zm.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Ma:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function km(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+hM(i.getShaderSource(t),a)}else return r}function dM(i,t){let e=uM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fM={[ad]:"Linear",[ld]:"Reinhard",[cd]:"Cineon",[il]:"ACESFilmic",[ud]:"AgX",[dd]:"Neutral",[hd]:"Custom"};function pM(i,t){let e=fM[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uh=new A;function mM(){pe.getLuminanceCoefficients(Uh);let i=Uh.x.toFixed(4),t=Uh.y.toFixed(4),e=Uh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dl).join(`
`)}function xM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _M(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function dl(i){return i!==""}function Hm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yM=/^[ \t]*#include +<([\w\d./]+)>/gm;function kd(i){return i.replace(yM,vM)}function vM(i,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return kd(e)}var MM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vm(i){return i.replace(MM,SM)}function SM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var bM={[nl]:"SHADOWMAP_TYPE_PCF",[_o]:"SHADOWMAP_TYPE_VSM"};function EM(i){return bM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var TM={[vo]:"ENVMAP_MODE_REFRACTION"};function wM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":TM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var AM={[od]:"ENVMAP_BLENDING_MULTIPLY",[em]:"ENVMAP_BLENDING_MIX",[nm]:"ENVMAP_BLENDING_ADD"};function RM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":AM[i.combine]||"ENVMAP_BLENDING_NONE"}function CM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=EM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wM(e),u=RM(e),f=gM(e),d=xM(r),g=s.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(dl).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(dl).join(`
`),p.length>0&&(p+=`
`)):(_=[Wm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dl).join(`
`),p=[Wm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?ne.tonemapping_pars_fragment:"",e.toneMapping!==Ui?pM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,dM("linearToOutputTexel",e.outputColorSpace),mM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dl).join(`
`)),o=kd(o),o=Hm(o,e),o=Gm(o,e),a=kd(a),a=Hm(a,e),a=Gm(a,e),o=Vm(o),a=Vm(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+_+o,E=m+p+a,v=Bm(s,s.VERTEX_SHADER,y),R=Bm(s,s.FRAGMENT_SHADER,E);s.attachShader(g,v),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(I){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(v)||"",N=s.getShaderInfoLog(R)||"",P=F.trim(),z=B.trim(),q=N.trim(),V=!0,st=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,R);else{let W=km(s,v,"vertex"),J=km(s,R,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+W+`
`+J)}else P!==""?Xt("WebGLProgram: Program Info Log:",P):(z===""||q==="")&&(st=!1);st&&(I.diagnostics={runnable:V,programLog:P,vertexShader:{log:z,prefix:_},fragmentShader:{log:q,prefix:p}})}s.deleteShader(v),s.deleteShader(R),x=new So(s,g),b=_M(s,g)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,lM)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cM++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=R,this}var IM=0,Hd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gd(t),e.set(t,n)),n}},Gd=class{constructor(t){this.id=IM++,this.code=t,this.usedTimes=0}};function PM(i){return i===Ls||i===cl||i===hl}function LM(i,t,e,n,s,r){let o=new io,a=new Hd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,D,I,F,B){let N=I.fog,P=F.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||z,q),st=f[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Xt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let J=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,et=J!==void 0?J.length:0,Rt=0;P.morphAttributes.position!==void 0&&(Rt=1),P.morphAttributes.normal!==void 0&&(Rt=2),P.morphAttributes.color!==void 0&&(Rt=3);let Gt,$,vt,Ct;if(st){let St=Oi[st];Gt=St.vertexShader,$=St.fragmentShader}else{Gt=x.vertexShader,$=x.fragmentShader;let St=a.getVertexShaderStage(x),Ce=a.getFragmentShaderStage(x);a.update(x,St,Ce),vt=St.id,Ct=Ce.id}let Bt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),zt=F.isInstancedMesh===!0,Fe=F.isBatchedMesh===!0,Vt=!!x.map,ie=!!x.matcap,le=!!V,tt=le&&V.isPMREMTexture===!0,dt=!!x.aoMap,ct=!!x.lightMap,wt=!!x.bumpMap&&x.wireframe===!1,yt=!!x.normalMap,Qt=!!x.displacementMap,Ut=!!x.emissiveMap,ce=!!x.metalnessMap,ue=!!x.roughnessMap,Me=x.anisotropy>0,O=x.clearcoat>0,tn=x.diffuseRoughness>0,se=x.dispersion>0,Pe=x.retroreflectivity>0,gt=x.iridescence>0,$e=x.sheen>0,kt=x.transmission>0,$t=Me&&!!x.anisotropyMap,C=O&&!!x.clearcoatMap,M=O&&!!x.clearcoatNormalMap,H=O&&!!x.clearcoatRoughnessMap,rt=tn&&!!x.diffuseRoughnessMap,j=gt&&!!x.iridescenceMap,ht=gt&&!!x.iridescenceThicknessMap,xt=$e&&!!x.sheenColorMap,Z=$e&&!!x.sheenRoughnessMap,K=!!x.specularMap,ft=!!x.specularColorMap,L=!!x.specularIntensityMap,Q=kt&&!!x.transmissionMap,Y=kt&&!!x.thicknessMap,pt=!!x.gradientMap,at=!!x.alphaMap,ut=x.alphaTest>0,Ft=!!x.alphaHash,ee=!!x.extensions,ot=Ui;x.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(ot=i.toneMapping);let Ot=tt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,jt={shaderID:st,shaderType:x.type,shaderName:x.name,vertexShader:Gt,fragmentShader:$,defines:x.defines,customVertexShaderID:vt,customFragmentShaderID:Ct,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Fe,batchingColor:Fe&&F._colorsTexture!==null,instancing:zt,instancingColor:zt&&F.instanceColor!==null,instancingMorph:zt&&F.morphTexture!==null,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Vt,matcap:ie,envMap:le,envMapMode:le&&V.mapping,envMapPMREM:tt,envMapMaxLod:tt?Ot.length-1:null,envMapSize:tt?Ot[0].width:null,aoMap:dt,lightMap:ct,bumpMap:wt,normalMap:yt,displacementMap:Qt,emissiveMap:Ut,normalMapObjectSpace:yt&&x.normalMapType===rm,normalMapTangentSpace:yt&&x.normalMapType===Lh,packedNormalMap:yt&&x.normalMapType===Lh&&PM(x.normalMap.format),metalnessMap:ce,roughnessMap:ue,anisotropy:Me,anisotropyMap:$t,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:tn,diffuseRoughnessMap:rt,dispersion:se,retroreflection:Pe,iridescence:gt,iridescenceMap:j,iridescenceThicknessMap:ht,sheen:$e,sheenColorMap:xt,sheenRoughnessMap:Z,specularMap:K,specularColorMap:ft,specularIntensityMap:L,transmission:kt,transmissionMap:Q,thicknessMap:Y,gradientMap:pt,opaque:x.transparent===!1&&x.blending===yo&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:ut,alphaHash:Ft,combine:x.combine,mapUv:Vt&&d(x.map.channel),aoMapUv:dt&&d(x.aoMap.channel),lightMapUv:ct&&d(x.lightMap.channel),bumpMapUv:wt&&d(x.bumpMap.channel),normalMapUv:yt&&d(x.normalMap.channel),displacementMapUv:Qt&&d(x.displacementMap.channel),emissiveMapUv:Ut&&d(x.emissiveMap.channel),metalnessMapUv:ce&&d(x.metalnessMap.channel),roughnessMapUv:ue&&d(x.roughnessMap.channel),anisotropyMapUv:$t&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(x.sheenRoughnessMap.channel),specularMapUv:K&&d(x.specularMap.channel),specularColorMapUv:ft&&d(x.specularColorMap.channel),specularIntensityMapUv:L&&d(x.specularIntensityMap.channel),transmissionMapUv:Q&&d(x.transmissionMap.channel),thicknessMapUv:Y&&d(x.thicknessMap.channel),alphaMapUv:at&&d(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(yt||Me),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!P.attributes.uv&&(Vt||at),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&yt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:Rt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:B.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Vt&&x.map.isVideoTexture===!0&&pe.getTransfer(x.map.colorSpace)===Te,decodeVideoTextureEmissive:Ut&&x.emissiveMap.isVideoTexture===!0&&pe.getTransfer(x.emissiveMap.colorSpace)===Te,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ke,flipSided:x.side===Gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ee&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&x.extensions.multiDraw===!0||Fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)b.push(D),b.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let b=f[x.type],D;if(b){let I=Oi[b];D=Tm.clone(I.uniforms)}else D=x.uniforms;return D}function E(x,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new CM(i,b,x,s),c.push(D),h.set(b,D)),D}function v(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){a.remove(x)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:E,releaseProgram:v,releaseShaderCache:R,programs:c,dispose:w}}function DM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function NM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,_,p,m){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:m},i[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=g,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=p,y.group=m),t++,y}function l(f,d,g,_,p,m,y){y.reversedDepth===!0&&(p=-p);let E=a(f,d,g,_,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):e.push(E)}function c(f,d,g,_,p,m){let y=a(f,d,g,_,p,m);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||NM),n.length>1&&n.sort(d||Xm),s.length>1&&s.sort(d||Xm)}function u(){for(let f=t,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function UM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new qm,i.set(n,[o])):s>=r.length?(o=new qm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function FM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new qt};break;case"SpotLight":e={position:new A,direction:new A,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function OM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var BM=0;function zM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kM(i){let t=new FM,e=OM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let s=new A,r=new we,o=new we;function a(c){let h=0,u=0,f=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let d=0,g=0,_=0,p=0,m=0,y=0,E=0,v=0,R=0,w=0,x=0,b=0,D=0,I=0;c.sort(zM);for(let B=0,N=c.length;B<N;B++){let P=c[B],z=P.color,q=P.intensity,V=P.distance,st=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ls?st=P.shadow.map.texture:st=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=z.r*q,u+=z.g*q,f+=z.b*q;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],q);I++}else if(P.isSunLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let J=P.shadow,et=e.get(P);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[g]=et,n.sunShadowMap[g]=st;let Rt=J.getViewportCount();for(let Gt=0;Gt<Rt;Gt++)n.sunShadowMatrix[_+Gt]=J.getMatrix(Gt),n.sunShadowCascade[_+Gt]=J._cascadeData[Gt];_+=Rt,g++}n.sun[d]=W,d++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let J=P.shadow,et=e.get(P);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize=J.mapSize,n.directionalShadow[p]=et,n.directionalShadowMap[p]=st,n.directionalShadowMatrix[p]=P.shadow.matrix,R++}n.directional[p]=W,p++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(z).multiplyScalar(q),W.distance=V,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[y]=W;let J=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,J.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[y]=J.matrix,P.castShadow){let et=e.get(P);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize=J.mapSize,n.spotShadow[y]=et,n.spotShadowMap[y]=st,x++}y++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(z).multiplyScalar(q),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[E]=W,E++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let J=P.shadow,et=e.get(P);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize=J.mapSize,et.shadowCameraNear=J.camera.near,et.shadowCameraFar=J.camera.far,n.pointShadow[m]=et,n.pointShadowMap[m]=st,n.pointShadowMatrix[m]=P.shadow.matrix,w++}n.point[m]=W,m++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(q),W.groundColor.copy(P.groundColor).multiplyScalar(q),n.hemi[v]=W,v++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let F=n.hash;(F.sunLength!==d||F.directionalLength!==p||F.pointLength!==m||F.spotLength!==y||F.rectAreaLength!==E||F.hemiLength!==v||F.numSunShadows!==g||F.numDirectionalShadows!==R||F.numPointShadows!==w||F.numSpotShadows!==x||F.numSpotMaps!==b||F.numLightProbes!==I)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=E,n.point.length=m,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-D,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=I,F.sunLength=d,F.directionalLength=p,F.pointLength=m,F.spotLength=y,F.rectAreaLength=E,F.hemiLength=v,F.numSunShadows=g,F.numDirectionalShadows=R,F.numPointShadows=w,F.numSpotShadows=x,F.numSpotMaps=b,F.numLightProbes=I,n.version=BM++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let v=c[y];if(v.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),f++}else if(v.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),R.halfWidth.set(v.width*.5,0,0),R.halfHeight.set(0,v.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function Ym(i){let t=new kM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function HM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ym(i),t.set(s,[a])):r>=o.length?(a=new Ym(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var GM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VM=`uniform sampler2D shadow_pass;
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
}`,WM=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],XM=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],$m=new we,ul=new A,Fd=new A;function qM(i,t,e){let n=new ws,s=new it,r=new it,o=new ze,a=new Pc,l=new Lc,c={},h=e.maxTextureSize,u={[Ps]:Gn,[Gn]:Ps,[Ke]:Ke},f=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:GM,fragmentShader:VM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new qe;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new mn(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nl;let m=this.type;this.render=function(w,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Xc&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nl);let D=i.getRenderTarget(),I=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),B=i.state;B.setBlending(ir),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let N=m!==this.type;N&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(z=>z.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,z=w.length;P<z;P++){let q=w[P],V=q.shadow;if(V===void 0){Xt("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let st=V.getFrameExtents();s.multiply(st),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,V.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||N===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===_o){if(q.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new si(s.x,s.y,{format:Ls,type:Ti,minFilter:zn,magFilter:zn,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new ss(s.x,s.y,fi),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=es,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=pn,V.map.depthTexture.magFilter=pn}else q.isPointLight?(V.map=new fl(s.x),V.map.depthTexture=new Na(s.x,Ei)):(V.map=new si(s.x,s.y),V.map.depthTexture=new ss(s.x,s.y,Ei)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=es,this.type===nl?(V.map.depthTexture.compareFunction=W?Md:vd,V.map.depthTexture.minFilter=zn,V.map.depthTexture.magFilter=zn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=pn,V.map.depthTexture.magFilter=pn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let J=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,b);let et=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let Rt=0;Rt<J;Rt++){let Gt=V.getCamera(Rt);if(q.isPointLight){let $=V.camera,vt=V.matrix,Ct=q.distance||$.far;Ct!==$.far&&($.far=Ct,$.updateProjectionMatrix()),ul.setFromMatrixPosition(q.matrixWorld),$.position.copy(ul),Fd.copy($.position),Fd.add(WM[Rt]),$.up.copy(XM[Rt]),$.lookAt(Fd),$.updateMatrixWorld(),vt.makeTranslation(-ul.x,-ul.y,-ul.z),$m.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),V._frustum.setFromProjectionMatrix($m,$.coordinateSystem,$.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget(V.map),i.clear());let $=V.getViewport(Rt);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),B.viewport(o)}n=V.getFrustum(Rt),v(x,b,Gt,q,et,this.type)}V.isPointLightShadow!==!0&&this.type===_o&&y(V,b),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(D,I,F)};function y(w,x){let b=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new si(s.x,s.y,{format:Ls,type:Ti}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,b,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,b,d,_,null)}function E(w,x,b,D){let I=null,F=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)I=F;else if(I=b.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=I.uuid,N=x.uuid,P=c[B];P===void 0&&(P={},c[B]=P);let z=P[N];z===void 0&&(z=I.clone(),P[N]=z,x.addEventListener("dispose",R)),I=z}if(I.visible=x.visible,I.wireframe=x.wireframe,D===_o?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:u[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=i.properties.get(I);B.light=b}return I}function v(w,x,b,D,I,F){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===_o)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let P=t.update(w),z=w.material;if(Array.isArray(z)){let q=P.groups;for(let V=0,st=q.length;V<st;V++){let W=q[V],J=z[W.materialIndex];if(J&&J.visible){let et=E(w,J,D,F);w.onBeforeShadow(i,w,x,b,P,et,W),i.renderBufferDirect(b,null,P,et,w,W),w.onAfterShadow(i,w,x,b,P,et,W)}}}else if(z.visible){let q=E(w,z,D,F);w.onBeforeShadow(i,w,x,b,P,q,null),i.renderBufferDirect(b,null,P,q,w,null),w.onAfterShadow(i,w,x,b,P,q,null)}}let N=w.children;for(let P=0,z=N.length;P<z;P++)v(N[P],x,b,D,I,F)}function R(w){w.target.removeEventListener("dispose",R);for(let b in c){let D=c[b],I=w.target.uuid;I in D&&(D[I].dispose(),delete D[I])}}}function YM(i,t){function e(){let L=!1,Q=new ze,Y=null,pt=new ze(0,0,0,0);return{setMask:function(at){Y!==at&&!L&&(i.colorMask(at,at,at,at),Y=at)},setLocked:function(at){L=at},setClear:function(at,ut,Ft,ee,ot){ot===!0&&(at*=ee,ut*=ee,Ft*=ee),Q.set(at,ut,Ft,ee),pt.equals(Q)===!1&&(i.clearColor(at,ut,Ft,ee),pt.copy(Q))},reset:function(){L=!1,Y=null,pt.set(-1,0,0,0)}}}function n(){let L=!1,Q=!1,Y=null,pt=null,at=null;return{setReversed:function(ut){if(Q!==ut){let Ft=t.get("EXT_clip_control");ut?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),Q=ut;let ee=at;at=null,this.setClear(ee)}},getReversed:function(){return Q},setTest:function(ut){ut?Mt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(ut){Y!==ut&&!L&&(i.depthMask(ut),Y=ut)},setFunc:function(ut){if(Q&&(ut=mm[ut]),pt!==ut){switch(ut){case uc:i.depthFunc(i.NEVER);break;case dc:i.depthFunc(i.ALWAYS);break;case fc:i.depthFunc(i.LESS);break;case jr:i.depthFunc(i.LEQUAL);break;case pc:i.depthFunc(i.EQUAL);break;case mc:i.depthFunc(i.GEQUAL);break;case gc:i.depthFunc(i.GREATER);break;case xc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=ut}},setLocked:function(ut){L=ut},setClear:function(ut){at!==ut&&(at=ut,Q&&(ut=1-ut),i.clearDepth(ut))},reset:function(){L=!1,Y=null,pt=null,at=null,Q=!1}}}function s(){let L=!1,Q=null,Y=null,pt=null,at=null,ut=null,Ft=null,ee=null,ot=null;return{setTest:function(Ot){L||(Ot?Mt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(Ot){Q!==Ot&&!L&&(i.stencilMask(Ot),Q=Ot)},setFunc:function(Ot,jt,St){(Y!==Ot||pt!==jt||at!==St)&&(i.stencilFunc(Ot,jt,St),Y=Ot,pt=jt,at=St)},setOp:function(Ot,jt,St){(ut!==Ot||Ft!==jt||ee!==St)&&(i.stencilOp(Ot,jt,St),ut=Ot,Ft=jt,ee=St)},setLocked:function(Ot){L=Ot},setClear:function(Ot){ot!==Ot&&(i.clearStencil(Ot),ot=Ot)},reset:function(){L=!1,Q=null,Y=null,pt=null,at=null,ut=null,Ft=null,ee=null,ot=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],_=null,p=!1,m=null,y=null,E=null,v=null,R=null,w=null,x=null,b=new qt(0,0,0),D=0,I=!1,F=null,B=null,N=null,P=null,z=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,st=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=st>=1):W.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=st>=2);let J=null,et={},Rt=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),$=new ze().fromArray(Rt),vt=new ze().fromArray(Gt);function Ct(L,Q,Y,pt){let at=new Uint8Array(4),ut=i.createTexture();i.bindTexture(L,ut),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<Y;Ft++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(Q+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return ut}let Bt={};Bt[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(i.DEPTH_TEST),o.setFunc(jr),wt(!1),yt(td),Mt(i.CULL_FACE),dt(ir);function Mt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function zt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Fe(L,Q){return f[L]!==Q?(i.bindFramebuffer(L,Q),f[L]=Q,L===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Q),L===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Vt(L,Q){let Y=g,pt=!1;if(L){Y=d.get(Q),Y===void 0&&(Y=[],d.set(Q,Y));let at=L.textures;if(Y.length!==at.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Ft=at.length;ut<Ft;ut++)Y[ut]=i.COLOR_ATTACHMENT0+ut;Y.length=at.length,pt=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,pt=!0);pt&&i.drawBuffers(Y)}function ie(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let le={[sr]:i.FUNC_ADD,[Bp]:i.FUNC_SUBTRACT,[zp]:i.FUNC_REVERSE_SUBTRACT};le[kp]=i.MIN,le[Hp]=i.MAX;let tt={[Gp]:i.ZERO,[Vp]:i.ONE,[Wp]:i.SRC_COLOR,[sd]:i.SRC_ALPHA,[Jp]:i.SRC_ALPHA_SATURATE,[$p]:i.DST_COLOR,[qp]:i.DST_ALPHA,[Xp]:i.ONE_MINUS_SRC_COLOR,[rd]:i.ONE_MINUS_SRC_ALPHA,[Zp]:i.ONE_MINUS_DST_COLOR,[Yp]:i.ONE_MINUS_DST_ALPHA,[Kp]:i.CONSTANT_COLOR,[Qp]:i.ONE_MINUS_CONSTANT_COLOR,[jp]:i.CONSTANT_ALPHA,[tm]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(L,Q,Y,pt,at,ut,Ft,ee,ot,Ot){if(L===ir){p===!0&&(zt(i.BLEND),p=!1);return}if(p===!1&&(Mt(i.BLEND),p=!0),L!==Op){if(L!==m||Ot!==I){if((y!==sr||R!==sr)&&(i.blendEquation(i.FUNC_ADD),y=sr,R=sr),Ot)switch(L){case yo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ed:i.blendFunc(i.ONE,i.ONE);break;case nd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case id:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",L);break}else switch(L){case yo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ed:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nd:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case id:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",L);break}E=null,v=null,w=null,x=null,b.set(0,0,0),D=0,m=L,I=Ot}return}at=at||Q,ut=ut||Y,Ft=Ft||pt,(Q!==y||at!==R)&&(i.blendEquationSeparate(le[Q],le[at]),y=Q,R=at),(Y!==E||pt!==v||ut!==w||Ft!==x)&&(i.blendFuncSeparate(tt[Y],tt[pt],tt[ut],tt[Ft]),E=Y,v=pt,w=ut,x=Ft),(ee.equals(b)===!1||ot!==D)&&(i.blendColor(ee.r,ee.g,ee.b,ot),b.copy(ee),D=ot),m=L,I=!1}function ct(L,Q){L.side===Ke?zt(i.CULL_FACE):Mt(i.CULL_FACE);let Y=L.side===Gn;Q&&(Y=!Y),wt(Y),L.blending===yo&&L.transparent===!1?dt(ir):dt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let pt=L.stencilWrite;a.setTest(pt),pt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ut(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(L){F!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),F=L)}function yt(L){L!==Up?(Mt(i.CULL_FACE),L!==B&&(L===td?i.cullFace(i.BACK):L===Fp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),B=L}function Qt(L){L!==N&&(V&&i.lineWidth(L),N=L)}function Ut(L,Q,Y){L?(Mt(i.POLYGON_OFFSET_FILL),(P!==Q||z!==Y)&&(P=Q,z=Y,o.getReversed()&&(Q=-Q,Y=-Y),i.polygonOffset(Q,Y))):zt(i.POLYGON_OFFSET_FILL)}function ce(L){L?Mt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function ue(L){L===void 0&&(L=i.TEXTURE0+q-1),J!==L&&(i.activeTexture(L),J=L)}function Me(L,Q,Y){Y===void 0&&(J===null?Y=i.TEXTURE0+q-1:Y=J);let pt=et[Y];pt===void 0&&(pt={type:void 0,texture:void 0},et[Y]=pt),(pt.type!==L||pt.texture!==Q)&&(J!==Y&&(i.activeTexture(Y),J=Y),i.bindTexture(L,Q||Bt[L]),pt.type=L,pt.texture=Q)}function O(){let L=et[J];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function tn(){try{i.compressedTexImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Pe(){try{i.texSubImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function gt(){try{i.texSubImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function $e(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function $t(){try{i.texStorage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function C(){try{i.texStorage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function M(){try{i.texImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function H(){try{i.texImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function rt(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function j(L,Q){u[L]!==Q&&(i.pixelStorei(L,Q),u[L]=Q)}function ht(L){$.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function xt(L){vt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),vt.copy(L))}function Z(L,Q){let Y=c.get(Q);Y===void 0&&(Y=new WeakMap,c.set(Q,Y));let pt=Y.get(L);pt===void 0&&(pt=i.getUniformBlockIndex(Q,L.name),i.uniformBlockBinding(Q,pt,pt),Y.set(L,pt))}function K(L,Q,Y){let at=c.get(Q).get(L);l[at]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,at,Y),l[at]=Y)}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,et={},f={},l={},d=new WeakMap,g=[],_=null,p=!1,m=null,y=null,E=null,v=null,R=null,w=null,x=null,b=new qt(0,0,0),D=0,I=!1,F=null,B=null,N=null,P=null,z=null,$.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Mt,disable:zt,bindFramebuffer:Fe,drawBuffers:Vt,useProgram:ie,setBlending:dt,setMaterial:ct,setFlipSided:wt,setCullFace:yt,setLineWidth:Qt,setPolygonOffset:Ut,setScissorTest:ce,activeTexture:ue,bindTexture:Me,unbindTexture:O,compressedTexImage2D:tn,compressedTexImage3D:se,texImage2D:M,texImage3D:H,pixelStorei:j,getParameter:rt,updateUBOMapping:Z,uniformBlockBinding:K,texStorage2D:$t,texStorage3D:C,texSubImage2D:Pe,texSubImage3D:gt,compressedTexSubImage2D:$e,compressedTexSubImage3D:kt,scissor:ht,viewport:xt,reset:ft}}function $M(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,_=new FinalizationRegistry(C=>g.delete(C)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,M){return p?new OffscreenCanvas(C,M):Sa("canvas")}function y(C,M,H){let rt=1,j=$t(C);if((j.width>H||j.height>H)&&(rt=H/Math.max(j.width,j.height)),rt<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let ht=Math.floor(rt*j.width),xt=Math.floor(rt*j.height);f===void 0&&(f=m(ht,xt));let Z=M?m(ht,xt):f;return Z.width=ht,Z.height=xt,Z.getContext("2d").drawImage(C,0,0,ht,xt),Xt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ht+"x"+xt+")."),Z}else return"data"in C&&Xt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function E(C){return C.generateMipmaps}function v(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,M,H,rt,j,ht=!1){if(C!==null){if(i[C]!==void 0)return i[C];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let xt;rt&&(xt=t.get("EXT_texture_norm16"),xt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===i.RED&&(H===i.FLOAT&&(Z=i.R32F),H===i.HALF_FLOAT&&(Z=i.R16F),H===i.UNSIGNED_BYTE&&(Z=i.R8),H===i.UNSIGNED_SHORT&&xt&&(Z=xt.R16_EXT),H===i.SHORT&&xt&&(Z=xt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.R8UI),H===i.UNSIGNED_SHORT&&(Z=i.R16UI),H===i.UNSIGNED_INT&&(Z=i.R32UI),H===i.BYTE&&(Z=i.R8I),H===i.SHORT&&(Z=i.R16I),H===i.INT&&(Z=i.R32I)),M===i.RG&&(H===i.FLOAT&&(Z=i.RG32F),H===i.HALF_FLOAT&&(Z=i.RG16F),H===i.UNSIGNED_BYTE&&(Z=i.RG8),H===i.UNSIGNED_SHORT&&xt&&(Z=xt.RG16_EXT),H===i.SHORT&&xt&&(Z=xt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RG8UI),H===i.UNSIGNED_SHORT&&(Z=i.RG16UI),H===i.UNSIGNED_INT&&(Z=i.RG32UI),H===i.BYTE&&(Z=i.RG8I),H===i.SHORT&&(Z=i.RG16I),H===i.INT&&(Z=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),H===i.UNSIGNED_INT&&(Z=i.RGB32UI),H===i.BYTE&&(Z=i.RGB8I),H===i.SHORT&&(Z=i.RGB16I),H===i.INT&&(Z=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),H===i.UNSIGNED_INT&&(Z=i.RGBA32UI),H===i.BYTE&&(Z=i.RGBA8I),H===i.SHORT&&(Z=i.RGBA16I),H===i.INT&&(Z=i.RGBA32I)),M===i.RGB&&(H===i.UNSIGNED_SHORT&&xt&&(Z=xt.RGB16_EXT),H===i.SHORT&&xt&&(Z=xt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),M===i.RGBA){let K=ht?Ma:pe.getTransfer(j);H===i.FLOAT&&(Z=i.RGBA32F),H===i.HALF_FLOAT&&(Z=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Z=K===Te?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&xt&&(Z=xt.RGBA16_EXT),H===i.SHORT&&xt&&(Z=xt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(C,M){let H;return C?M===null||M===Ei||M===or?H=i.DEPTH24_STENCIL8:M===fi?H=i.DEPTH32F_STENCIL8:M===Mo&&(H=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ei||M===or?H=i.DEPTH_COMPONENT24:M===fi?H=i.DEPTH_COMPONENT32F:M===Mo&&(H=i.DEPTH_COMPONENT16),H}function b(C,M){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==pn&&C.minFilter!==zn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function D(C){let M=new WeakRef(C);n.get(C).__ref=M,g.add(M),_.register(C,M,M)}function I(C){let M=n.get(C).__ref;M!==void 0&&(g.delete(M),_.unregister(M))}function F(C){N(C.target)}function B(C){P(C.target)}function N(C){C.removeEventListener("dispose",F),I(C),q(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function P(C){C.removeEventListener("dispose",B),I(C),st(C)}function z(){for(let C of g){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?P(M):N(M))}g.clear(),u.clear()}function q(C){let M=n.get(C);if(M.__webglInit===void 0)return;let H=C.source,rt=d.get(H);if(rt){let j=rt[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&V(C),Object.keys(rt).length===0&&d.delete(H)}n.remove(C)}function V(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let H=C.source,rt=d.get(H);delete rt[M.__cacheKey],o.memory.textures--}function st(C){let M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&N(H),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let ht=0;ht<M.__webglFramebuffer[j].length;ht++)i.deleteFramebuffer(M.__webglFramebuffer[j][ht]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let rt=C.textures;for(let j=0,ht=rt.length;j<ht;j++){let xt=n.get(rt[j]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(rt[j])}n.remove(C)}let W=0;function J(){W=0}function et(){return W}function Rt(C){W=C}function Gt(){let C=W;return C>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function $(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function vt(C,M){let H=n.get(C);if(C.isVideoTexture&&$e(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let rt=C.image;if(rt===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(H,C,M);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function Ct(C,M){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){ct(H,C,M);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function Bt(C,M){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){ct(H,C,M);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function Mt(C,M){let H=n.get(C);if(C.version>0&&H.__version!==C.version){wt(H,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}let zt={[Es]:i.REPEAT,[Pi]:i.CLAMP_TO_EDGE,[_c]:i.MIRRORED_REPEAT},Fe={[pn]:i.NEAREST,[im]:i.NEAREST_MIPMAP_NEAREST,[sl]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[$c]:i.LINEAR_MIPMAP_NEAREST,[os]:i.LINEAR_MIPMAP_LINEAR},Vt={[am]:i.NEVER,[Sd]:i.ALWAYS,[lm]:i.LESS,[vd]:i.LEQUAL,[cm]:i.EQUAL,[Md]:i.GEQUAL,[hm]:i.GREATER,[um]:i.NOTEQUAL};function ie(C,M){if(M.type===fi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===zn||M.magFilter===$c||M.magFilter===sl||M.magFilter===os||M.minFilter===zn||M.minFilter===$c||M.minFilter===sl||M.minFilter===os)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,zt[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,zt[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,zt[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Fe[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Fe[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Vt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===pn||M.minFilter!==sl&&M.minFilter!==os||M.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function le(C,M){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",F),D(M));let rt=M.source,j=d.get(rt);j===void 0&&(j={},d.set(rt,j));let ht=$(M);if(ht!==C.__cacheKey){j[ht]===void 0&&(j[ht]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),j[ht].usedTimes++;let xt=j[C.__cacheKey];xt!==void 0&&(j[C.__cacheKey].usedTimes--,xt.usedTimes===0&&V(M)),C.__cacheKey=ht,C.__webglTexture=j[ht].texture}return H}function tt(C,M,H){return Math.floor(Math.floor(C/H)/M)}function dt(C,M,H,rt){let ht=C.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,H,rt,M.data);else{ht.sort((L,Q)=>L.start-Q.start);let xt=0;for(let L=1;L<ht.length;L++){let Q=ht[xt],Y=ht[L],pt=Q.start+Q.count,at=tt(Y.start,M.width,4),ut=tt(Q.start,M.width,4);Y.start<=pt+1&&at===ut&&tt(Y.start+Y.count-1,M.width,4)===at?Q.count=Math.max(Q.count,Y.start+Y.count-Q.start):(++xt,ht[xt]=Y)}ht.length=xt+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let L=0,Q=ht.length;L<Q;L++){let Y=ht[L],pt=Math.floor(Y.start/4),at=Math.ceil(Y.count/4),ut=pt%M.width,Ft=Math.floor(pt/M.width),ee=at,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(i.TEXTURE_2D,0,ut,Ft,ee,ot,H,rt,M.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function ct(C,M,H){let rt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(rt=i.TEXTURE_3D);let j=le(C,M),ht=M.source;e.bindTexture(rt,C.__webglTexture,i.TEXTURE0+H);let xt=n.get(ht);if(ht.version!==xt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap!="undefined"&&M.image instanceof ImageBitmap)===!1){let ot=pe.getPrimaries(pe.workingColorSpace),Ot=M.colorSpace===ls?null:pe.getPrimaries(M.colorSpace),jt=M.colorSpace===ls||ot===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let K=y(M.image,!1,s.maxTextureSize);K=kt(M,K);let ft=r.convert(M.format,M.colorSpace),L=r.convert(M.type),Q=w(M.internalFormat,ft,L,M.normalized,M.colorSpace,M.isVideoTexture);ie(rt,M);let Y,pt=M.mipmaps,at=M.isVideoTexture!==!0,ut=xt.__version===void 0||j===!0,Ft=ht.dataReady,ee=b(M,K);if(M.isDepthTexture)Q=x(M.format===as,M.type),ut&&(at?e.texStorage2D(i.TEXTURE_2D,1,Q,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,Q,K.width,K.height,0,ft,L,null));else if(M.isDataTexture)if(pt.length>0){at&&ut&&e.texStorage2D(i.TEXTURE_2D,ee,Q,pt[0].width,pt[0].height);for(let ot=0,Ot=pt.length;ot<Ot;ot++)Y=pt[ot],at?Ft&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Y.width,Y.height,ft,L,Y.data):e.texImage2D(i.TEXTURE_2D,ot,Q,Y.width,Y.height,0,ft,L,Y.data);M.generateMipmaps=!1}else at?(ut&&e.texStorage2D(i.TEXTURE_2D,ee,Q,K.width,K.height),Ft&&dt(M,K,ft,L)):e.texImage2D(i.TEXTURE_2D,0,Q,K.width,K.height,0,ft,L,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){at&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,Q,pt[0].width,pt[0].height,K.depth);for(let ot=0,Ot=pt.length;ot<Ot;ot++)if(Y=pt[ot],M.format!==wi)if(ft!==null)if(at){if(Ft)if(M.layerUpdates.size>0){let jt=Cd(Y.width,Y.height,M.format,M.type);for(let St of M.layerUpdates){let Ce=Y.data.subarray(St*jt/Y.data.BYTES_PER_ELEMENT,(St+1)*jt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,St,Y.width,Y.height,1,ft,Ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Y.width,Y.height,K.depth,ft,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,Q,Y.width,Y.height,K.depth,0,Y.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?Ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Y.width,Y.height,K.depth,ft,L,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,Q,Y.width,Y.height,K.depth,0,ft,L,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{at&&ut&&e.texStorage2D(i.TEXTURE_2D,ee,Q,pt[0].width,pt[0].height);for(let ot=0,Ot=pt.length;ot<Ot;ot++)Y=pt[ot],M.format!==wi?ft!==null?at?Ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,Y.width,Y.height,ft,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,Q,Y.width,Y.height,0,Y.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?Ft&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Y.width,Y.height,ft,L,Y.data):e.texImage2D(i.TEXTURE_2D,ot,Q,Y.width,Y.height,0,ft,L,Y.data)}else if(M.isDataArrayTexture)if(at){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,Q,K.width,K.height,K.depth),Ft)if(M.layerUpdates.size>0){let ot=Cd(K.width,K.height,M.format,M.type);for(let Ot of M.layerUpdates){let jt=K.data.subarray(Ot*ot/K.data.BYTES_PER_ELEMENT,(Ot+1)*ot/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ot,K.width,K.height,1,ft,L,jt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ft,L,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,K.width,K.height,K.depth,0,ft,L,K.data);else if(M.isData3DTexture)at?(ut&&e.texStorage3D(i.TEXTURE_3D,ee,Q,K.width,K.height,K.depth),Ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ft,L,K.data)):e.texImage3D(i.TEXTURE_3D,0,Q,K.width,K.height,K.depth,0,ft,L,K.data);else if(M.isFramebufferTexture){if(ut)if(at)e.texStorage2D(i.TEXTURE_2D,ee,Q,K.width,K.height);else{let ot=K.width,Ot=K.height;for(let jt=0;jt<ee;jt++)e.texImage2D(i.TEXTURE_2D,jt,Q,ot,Ot,0,ft,L,null),ot>>=1,Ot>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let ot=i.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),K.parentNode!==ot){ot.appendChild(K),u.add(M),ot.onpaint=Ot=>{let jt=Ot.changedElements;for(let St of u)jt.includes(St.image)&&(St.needsUpdate=!0)},ot.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let jt=i.RGBA,St=i.RGBA,Ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,jt,St,Ce,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pt.length>0){if(at&&ut){let ot=$t(pt[0]);e.texStorage2D(i.TEXTURE_2D,ee,Q,ot.width,ot.height)}for(let ot=0,Ot=pt.length;ot<Ot;ot++)Y=pt[ot],at?Ft&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,ft,L,Y):e.texImage2D(i.TEXTURE_2D,ot,Q,ft,L,Y);M.generateMipmaps=!1}else if(at){if(ut){let ot=$t(K);e.texStorage2D(i.TEXTURE_2D,ee,Q,ot.width,ot.height)}Ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,L,K)}else e.texImage2D(i.TEXTURE_2D,0,Q,ft,L,K);E(M)&&M.mipmapsAutoUpdate===!0&&v(rt),xt.__version=ht.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function wt(C,M,H){if(M.image.length!==6)return;let rt=le(C,M),j=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);let ht=n.get(j);if(j.version!==ht.__version||rt===!0){e.activeTexture(i.TEXTURE0+H);let xt=pe.getPrimaries(pe.workingColorSpace),Z=M.colorSpace===ls?null:pe.getPrimaries(M.colorSpace),K=M.colorSpace===ls||xt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ft=M.isCompressedTexture||M.image[0].isCompressedTexture,L=M.image[0]&&M.image[0].isDataTexture,Q=[];for(let St=0;St<6;St++)!ft&&!L?Q[St]=y(M.image[St],!0,s.maxCubemapSize):Q[St]=L?M.image[St].image:M.image[St],Q[St]=kt(M,Q[St]);let Y=Q[0],pt=r.convert(M.format,M.colorSpace),at=r.convert(M.type),ut=w(M.internalFormat,pt,at,M.normalized,M.colorSpace),Ft=M.isVideoTexture!==!0,ee=ht.__version===void 0||rt===!0,ot=j.dataReady,Ot=b(M,Y);ie(i.TEXTURE_CUBE_MAP,M);let jt;if(M.isDepthTexture){if(ut=x(M.format===as,M.type),ee)if(Ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ut,Y.width,Y.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ut,Y.width,Y.height,0,pt,at,null)}else if(ft){Ft&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ut,Y.width,Y.height);for(let St=0;St<6;St++){jt=Q[St].mipmaps;for(let Ce=0;Ce<jt.length;Ce++){let hn=jt[Ce];M.format!==wi?pt!==null?Ft?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ce,0,0,hn.width,hn.height,pt,hn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ce,ut,hn.width,hn.height,0,hn.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ce,0,0,hn.width,hn.height,pt,at,hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ce,ut,hn.width,hn.height,0,pt,at,hn.data)}}}else{if(jt=M.mipmaps,Ft&&ee){jt.length>0&&Ot++;let St=$t(Q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ut,St.width,St.height)}for(let St=0;St<6;St++)if(L){Ft?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Q[St].width,Q[St].height,pt,at,Q[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ut,Q[St].width,Q[St].height,0,pt,at,Q[St].data);for(let Ce=0;Ce<jt.length;Ce++){let xs=jt[Ce].image[St].image;Ft?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ce+1,0,0,xs.width,xs.height,pt,at,xs.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ce+1,ut,xs.width,xs.height,0,pt,at,xs.data)}}else{Ft?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,pt,at,Q[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ut,pt,at,Q[St]);for(let Ce=0;Ce<jt.length;Ce++){let hn=jt[Ce];Ft?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ce+1,0,0,pt,at,hn.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ce+1,ut,pt,at,hn.image[St])}}}E(M)&&M.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ht.__version=j.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function yt(C,M,H,rt,j,ht){let xt=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),K=w(H.internalFormat,xt,Z,H.normalized,H.colorSpace),ft=n.get(M),L=n.get(H);if(L.__renderTarget=M,!ft.__hasExternalTextures){let Q=Math.max(1,M.width>>ht),Y=Math.max(1,M.height>>ht);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ht,K,Q,Y,M.depth,0,xt,Z,null):e.texImage2D(j,ht,K,Q,Y,0,xt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),gt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,j,L.__webglTexture,0,Pe(M)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,j,L.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(C,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let rt=M.depthTexture,j=rt&&rt.isDepthTexture?rt.type:null,ht=x(M.stencilBuffer,j),xt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(M),ht,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(M),ht,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ht,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,C)}else{let rt=M.textures;for(let j=0;j<rt.length;j++){let ht=rt[j],xt=r.convert(ht.format,ht.colorSpace),Z=r.convert(ht.type),K=w(ht.internalFormat,xt,Z,ht.normalized,ht.colorSpace);gt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(M),K,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(M),K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(C,M,H){let rt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(M.depthTexture);j.__renderTarget=M;let ht=rt?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||ht.width!==M.width||ht.height!==M.height)&&(ht.width=M.width,ht.height=M.height,M.depthTexture.needsUpdate=!0),rt?Mt(M.depthTexture,0):vt(M.depthTexture,0);let xt=j.__webglTexture,Z=Pe(M),K=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ft=M.depthTexture.format===as?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===es)gt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,K,xt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ft,K,xt,0);else if(M.depthTexture.format===as)gt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,K,xt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ft,K,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(C){let M=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let rt=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),rt){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,rt.removeEventListener("dispose",j)};rt.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=rt}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let rt=0;rt<6;rt++)Ut(M.__webglFramebuffer[rt],C,rt);else C.texture.mipmaps.length>0?Ut(M.__webglFramebuffer[0],C,0):Ut(M.__webglFramebuffer,C,0);else if(H){M.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[rt]),M.__webglDepthbuffer[rt]===void 0)M.__webglDepthbuffer[rt]=i.createRenderbuffer(),Qt(M.__webglDepthbuffer[rt],C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=M.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ht)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Qt(M.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(C,M,H){let rt=n.get(C);M!==void 0&&yt(rt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&ce(C)}function Me(C){let M=C.texture,H=n.get(C),rt=n.get(M);C.addEventListener("dispose",B),D(C);let j=C.textures,ht=C.isWebGLCubeRenderTarget===!0,xt=j.length>1;if(xt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=M.version,o.memory.textures++),ht){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let K=0;K<M.mipmaps.length;K++)H.__webglFramebuffer[Z][K]=i.createFramebuffer()}else H.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)H.__webglFramebuffer[Z]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(xt)for(let Z=0,K=j.length;Z<K;Z++){let ft=n.get(j[Z]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&gt(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let K=j[Z];H.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let ft=r.convert(K.format,K.colorSpace),L=r.convert(K.type),Q=w(K.internalFormat,ft,L,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),Y=Pe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,Q,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Qt(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),ie(i.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)yt(H.__webglFramebuffer[Z][K],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else yt(H.__webglFramebuffer[Z],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(M)?v(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let Z=0,K=j.length;Z<K;Z++){let ft=j[Z],L=n.get(ft),Q=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,L.__webglTexture),ie(Q,ft),yt(H.__webglFramebuffer,C,ft,i.COLOR_ATTACHMENT0+Z,Q,0),E(ft)&&v(Q)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,rt.__webglTexture),ie(Z,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)yt(H.__webglFramebuffer[K],C,M,i.COLOR_ATTACHMENT0,Z,K);else yt(H.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,Z,0);E(M)?v(Z):M.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ce(C)}function O(C){let M=C.textures;for(let H=0,rt=M.length;H<rt;H++){let j=M[H];if(E(j)&&j.mipmapsAutoUpdate===!0){let ht=R(C),xt=n.get(j).__webglTexture;e.bindTexture(ht,xt),v(ht),e.unbindTexture()}}}let tn=[];function se(C){if(C.samples>0){if(gt(C)===!1){let M=C.textures,H=C.width,rt=C.height,j=i.COLOR_BUFFER_BIT,ht=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(C),Z=M.length>1;if(Z)for(let ft=0;ft<M.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let ft=0;ft<M.length;ft++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);let L=n.get(M[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,H,rt,0,0,H,rt,j,i.NEAREST),l===!0&&(tn.length=0,tn.push(i.COLOR_ATTACHMENT0+ft),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&tn.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ft=0;ft<M.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);let L=n.get(M[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Pe(C){return Math.min(s.maxSamples,C.samples)}function gt(C){let M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function $e(C){let M=o.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function kt(C,M){let H=C.colorSpace,rt=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==va&&H!==ls&&(pe.getTransfer(H)===Te?(rt!==wi||j!==qn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",H)),M}function $t(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=J,this.getTextureUnits=et,this.setTextureUnits=Rt,this.setTexture2D=vt,this.setTexture2DArray=Ct,this.setTexture3D=Bt,this.setTextureCube=Mt,this.rebindTextures=ue,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=gt,this.dispose=z}function ZM(i,t){function e(n,s=ls){let r,o=pe.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===Jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Kc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pd)return i.BYTE;if(n===md)return i.SHORT;if(n===Mo)return i.UNSIGNED_SHORT;if(n===Zc)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===Ti)return i.HALF_FLOAT;if(n===_d)return i.ALPHA;if(n===yd)return i.RGB;if(n===wi)return i.RGBA;if(n===es)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===Qc)return i.RED;if(n===jc)return i.RED_INTEGER;if(n===Ls)return i.RG;if(n===th)return i.RG_INTEGER;if(n===eh)return i.RGBA_INTEGER;if(n===rl||n===ol||n===al||n===ll)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===al)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ll)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nh||n===ih||n===sh||n===rh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ih)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oh||n===ah||n===lh||n===ch||n===hh||n===cl||n===uh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oh||n===ah)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ch)return r.COMPRESSED_R11_EAC;if(n===hh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===cl)return r.COMPRESSED_RG11_EAC;if(n===uh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dh||n===fh||n===ph||n===mh||n===gh||n===xh||n===_h||n===yh||n===vh||n===Mh||n===Sh||n===bh||n===Eh||n===Th)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ph)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_h)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Th)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wh||n===Ah||n===Rh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wh)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ch||n===Ih||n===hl||n===Ph)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ch)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var JM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,KM=`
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

}`,Vd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ua(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ni({vertexShader:JM,fragmentShader:KM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new mn(new Xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wd=class extends Li{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=typeof XRWebGLBinding!="undefined",p=new Vd,m={},y=e.getContextAttributes(),E=null,v=null,R=[],w=[],x=new it,b=null,D=null,I=new Dn;I.viewport=new ze;let F=new Dn;F.viewport=new ze;let B=[I,F],N=new Vc,P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let vt=R[$];return vt===void 0&&(vt=new so,R[$]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function($){let vt=R[$];return vt===void 0&&(vt=new so,R[$]=vt),vt.getGripSpace()},this.getHand=function($){let vt=R[$];return vt===void 0&&(vt=new so,R[$]=vt),vt.getHandSpace()};function q($){let vt=w.indexOf($.inputSource);if(vt===-1)return;let Ct=R[vt];Ct!==void 0&&(Ct.update($.inputSource,$.frame,c||o),Ct.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",st);for(let $=0;$<R.length;$++){let vt=w[$];vt!==null&&(w[$]=null,R[$].disconnect(vt))}P=null,z=null,p.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(E),d=null,f=null,u=null,s=null,v=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),D!==null){let $=D.camera;$.fov=D.fov,$.zoom=D.zoom,$.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",V),s.addEventListener("inputsourceschange",st),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Bt=null,Mt=null;y.depth&&(Mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=y.stencil?as:es,Bt=y.stencil?or:Ei);let zt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new si(f.textureWidth,f.textureHeight,{format:wi,type:qn,depthTexture:new ss(f.textureWidth,f.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ct={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new si(d.framebufferWidth,d.framebufferHeight,{format:wi,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function st($){for(let vt=0;vt<$.removed.length;vt++){let Ct=$.removed[vt],Bt=w.indexOf(Ct);Bt>=0&&(w[Bt]=null,R[Bt].disconnect(Ct))}for(let vt=0;vt<$.added.length;vt++){let Ct=$.added[vt],Bt=w.indexOf(Ct);if(Bt===-1){for(let zt=0;zt<R.length;zt++)if(zt>=w.length){w.push(Ct),Bt=zt;break}else if(w[zt]===null){w[zt]=Ct,Bt=zt;break}if(Bt===-1)break}let Mt=R[Bt];Mt&&Mt.connect(Ct)}}function W($,vt){vt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(vt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let vt=$.near,Ct=$.far;p.texture!==null&&(p.depthNear>0&&(vt=p.depthNear),p.depthFar>0&&(Ct=p.depthFar)),N.near=F.near=I.near=vt,N.far=F.far=I.far=Ct,(P!==N.near||z!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,z=N.far),N.layers.mask=$.layers.mask|6,I.layers.mask=N.layers.mask&-5,F.layers.mask=N.layers.mask&-3;let Bt=$.parent,Mt=N.cameras;W(N,Bt);for(let zt=0;zt<Mt.length;zt++)W(Mt[zt],Bt);N.projectionMatrix.copy(I.projectionMatrix),N.projectionMatrixInverse.copy(I.projectionMatrixInverse),D===null&&$.isPerspectiveCamera&&(D={camera:$,fov:$.fov,zoom:$.zoom}),J($,N,Bt)};function J($,vt,Ct){Ct===null?$.matrix.copy(vt.matrixWorld):($.matrix.copy(Ct.matrixWorld),$.matrix.invert(),$.matrix.multiply(vt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(vt.projectionMatrix),$.projectionMatrixInverse.copy(vt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ea*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function($){return m[$]};let et=null;function Rt($,vt){if(h=vt.getViewerPose(c||o),g=vt,h!==null){let Ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Bt=!1;Ct.length!==N.cameras.length&&(N.cameras.length=0,Bt=!0);for(let Vt=0;Vt<Ct.length;Vt++){let ie=Ct[Vt],le=null;if(d!==null)le=d.getViewport(ie);else{let dt=u.getViewSubImage(f,ie);le=dt.viewport,Vt===0&&(t.setRenderTargetTextures(v,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(v))}let tt=B[Vt];tt===void 0&&(tt=new Dn,tt.layers.enable(Vt),tt.viewport=new ze,B[Vt]=tt),tt.matrix.fromArray(ie.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ie.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(le.x,le.y,le.width,le.height),Vt===0&&(N.matrix.copy(tt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Bt===!0&&N.cameras.push(tt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Vt=u.getDepthInformation(Ct[0]);Vt&&Vt.isValid&&Vt.texture&&p.init(Vt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Vt=0;Vt<Ct.length;Vt++){let ie=Ct[Vt].camera;if(ie){let le=m[ie];le||(le=new Ua,m[ie]=le);let tt=u.getCameraImage(ie);le.sourceTexture=tt}}}}for(let Ct=0;Ct<R.length;Ct++){let Bt=w[Ct],Mt=R[Ct];Bt!==null&&Mt!==void 0&&Mt.update(Bt,vt,c||o)}et&&et($,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),g=null}let Gt=new Zm;Gt.setAnimationLoop(Rt),this.setAnimationLoop=function($){et=$},this.dispose=function(){}}},QM=new we,r0=new Zt;r0.set(-1,0,0,0,1,0,0,0,1);function jM(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,wd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,E,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Gn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Gn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),E=y.envMap,v=y.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(QM.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(r0),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=E*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tS(i,t,e,n){let s={},r={};function o(y,E){let v=E.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,E){let v=s[y.id];v===void 0&&(g(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",p));let R=E.program;n.updateUBOMapping(y,R);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let E=i.createBuffer(),v=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,v,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],v=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,x=v.length;w<x;w++){let b=v[w];if(Array.isArray(b))for(let D=0,I=b.length;D<I;D++)h(b[D],w,D,R);else h(b,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,E,v,R){if(f(y,E,v,R)===!0){let w=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let D=0;D<x.length;D++){let I=x[D],F=_(I,!0);u(I,y.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,E,v){typeof y=="number"||typeof y=="boolean"?E[v]=y:y.isMatrix3?(E[v]=y.elements[0],E[v+1]=y.elements[1],E[v+2]=y.elements[2],E[v+3]=0,E[v+4]=y.elements[3],E[v+5]=y.elements[4],E[v+6]=y.elements[5],E[v+7]=0,E[v+8]=y.elements[6],E[v+9]=y.elements[7],E[v+10]=y.elements[8],E[v+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-v),v):y.toArray(E,v)}function f(y,E,v,R){let w=y.value,x=E+"_"+v;if(Array.isArray(w)){R[x]===void 0&&(R[x]=[]);let b=R[x],D=!1;for(let I=0;I<w.length;I++)d(w[I],b,I)===!0&&(D=!0);return D}return d(w,R,x)}function d(y,E,v){if(E[v]===void 0)return typeof y=="number"||typeof y=="boolean"?E[v]=y:ArrayBuffer.isView(y)?E[v]=y.slice():E[v]=y.clone(),!0;{let R=E[v];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return E[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function g(y){let E=y.uniforms,v=0,R=16;for(let x=0,b=E.length;x<b;x++){let D=Array.isArray(E[x])?E[x]:[E[x]];for(let I=0,F=D.length;I<F;I++){let B=D[I],N=Array.isArray(B.value)?B.value:[B.value],P=Array.isArray(E[x])||Array.isArray(B.value),z=v;for(let V=0,st=N.length;V<st;V++){let W=N[V],J=_(W,P),et=v%R,Rt=et%J.boundary,Gt=et+Rt;v+=Rt,Gt!==0&&R-Gt<J.storage&&(v+=R-Gt),V===0&&(z=v),v+=J.storage}let q=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new q((v-z)/Float32Array.BYTES_PER_ELEMENT),B.__offset=z}}let w=v%R;return w>0&&(v+=R-w),y.__size=v,y.__cache={},this}function _(y,E){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(y){let E=y.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var eS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function nS(){return Fi===null&&(Fi=new Pa(eS,16,16,Ls,Ti),Fi.name="DFG_LUT",Fi.minFilter=zn,Fi.magFilter=zn,Fi.wrapS=Pi,Fi.wrapT=Pi,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var Fh=class{constructor(t={}){let{canvas:e=dm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=qn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=d,p=new Set([eh,th,jc]),m=new Set([qn,Ei,Mo,or,Jc,Kc]),y=new Uint32Array(4),E=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},R=null,w=null,x=[],b=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,B=null,N=null,P=null,z=null;this._outputColorSpace=fn;let q=0,V=0,st=null,W=-1,J=null,et=new ze,Rt=new ze,Gt=null,$=new qt(0),vt=0,Ct=e.width,Bt=e.height,Mt=1,zt=null,Fe=null,Vt=new ze(0,0,Ct,Bt),ie=new ze(0,0,Ct,Bt),le=!1,tt=new ws,dt=new Ec,ct=!1,wt=!1,yt=new we,Qt=new A,Ut=new ze,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function Me(){return st===null?Mt:1}let O=n;function tn(S,U){return e.getContext(S,U)}let se,Pe,gt,$e,kt,$t,C,M,H,rt,j,ht,xt,Z,K,ft,L,Q,Y,pt,at,ut,Ft;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",St,!1),O===null){let U="webgl2";if(O=tn(U,S),O===null)throw tn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(S){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Wt("WebGLRenderer: "+S.message),S}function ee(){se=new fv(O),se.init(),at=new ZM(O,se),Pe=new nv(O,se,t,at),gt=new YM(O,se),Pe.reversedDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),N=O.createFramebuffer(),P=O.createFramebuffer(),z=O.createFramebuffer(),$e=new gv(O),kt=new DM,$t=new $M(O,se,gt,kt,Pe,at,$e),C=new dv(I),M=new _x(O),ut=new tv(O,M),H=new pv(O,M,$e,ut),rt=new _v(O,H,M,ut,$e),Q=new xv(O,Pe,$t),K=new iv(kt),j=new LM(I,C,se,Pe,ut,K),ht=new jM(I,kt),xt=new UM,Z=new HM(se),L=new jy(I,C,gt,rt,g,l),ft=new qM(I,rt,Pe),Ft=new tS(O,$e,Pe,gt),Y=new ev(O,se,$e),pt=new mv(O,se,$e),$e.programs=j.programs,I.capabilities=Pe,I.extensions=se,I.properties=kt,I.renderLists=xt,I.shadowMap=ft,I.state=gt,I.info=$e}_!==qn&&(D=new vv(_,e.width,e.height,a,s,r));let ot=new Wd(I,O);this.xr=ot,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=se.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=se.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(S){S!==void 0&&(Mt=S,this.setSize(Ct,Bt,!1))},this.getSize=function(S){return S.set(Ct,Bt)},this.setSize=function(S,U,X=!0){if(ot.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=S,Bt=U,e.width=Math.floor(S*Mt),e.height=Math.floor(U*Mt),X===!0&&(e.style.width=S+"px",e.style.height=U+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(Ct*Mt,Bt*Mt).floor()},this.setDrawingBufferSize=function(S,U,X){Ct=S,Bt=U,Mt=X,e.width=Math.floor(S*X),e.height=Math.floor(U*X),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(_===qn){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(et)},this.getViewport=function(S){return S.copy(Vt)},this.setViewport=function(S,U,X,k){S.isVector4?Vt.set(S.x,S.y,S.z,S.w):Vt.set(S,U,X,k),gt.viewport(et.copy(Vt).multiplyScalar(Me()).round())},this.getScissor=function(S){return S.copy(ie)},this.setScissor=function(S,U,X,k){S.isVector4?ie.set(S.x,S.y,S.z,S.w):ie.set(S,U,X,k),gt.scissor(Rt.copy(ie).multiplyScalar(Me()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(S){gt.setScissorTest(le=S)},this.setOpaqueSort=function(S){zt=S},this.setTransparentSort=function(S){Fe=S},this.getClearColor=function(S){return S.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,X=!0){let k=0;if(S){let G=!1;if(st!==null){let _t=st.texture.format;G=p.has(_t)}if(G){let _t=st.texture.type,It=m.has(_t),mt=L.getClearColor(),Et=L.getClearAlpha(),Nt=mt.r,Jt=mt.g,de=mt.b;It?(y[0]=Nt,y[1]=Jt,y[2]=de,y[3]=Et,O.clearBufferuiv(O.COLOR,0,y)):(E[0]=Nt,E[1]=Jt,E[2]=de,E[3]=Et,O.clearBufferiv(O.COLOR,0,E))}else k|=O.COLOR_BUFFER_BIT}U&&(k|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&O.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),B=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),L.dispose(),xt.dispose(),Z.dispose(),$t.dispose(),kt.dispose(),C.dispose(),rt.dispose(),H.dispose(),ut.dispose(),Ft.dispose(),j.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Vf),ot.removeEventListener("sessionend",Wf),qs.stop()};function Ot(S){S.preventDefault(),ba("WebGLRenderer: Context Lost."),F=!0}function jt(){ba("WebGLRenderer: Context Restored."),F=!1;let S=$e.autoReset,U=ft.enabled,X=ft.autoUpdate,k=ft.needsUpdate,G=ft.type;ee(),$e.autoReset=S,ft.enabled=U,ft.autoUpdate=X,ft.needsUpdate=k,ft.type=G}function St(S){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ce(S){let U=S.target;U.removeEventListener("dispose",Ce),hn(U)}function hn(S){xs(S),kt.remove(S)}function xs(S){let U=kt.get(S).programs;U!==void 0&&(U.forEach(function(X){j.releaseProgram(X)}),S.isShaderMaterial&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,X,k,G,_t){U===null&&(U=ce);let It=G.isMesh&&G.matrixWorld.determinantAffine()<0,mt=sg(S,U,X,k,G);gt.setMaterial(k,It);let Et=X.index,Nt=1;if(k.wireframe===!0){if(Et=H.getWireframeAttribute(X),Et===void 0)return;Nt=2}let Jt=X.drawRange,de=X.attributes.position,Pt=Jt.start*Nt,fe=(Jt.start+Jt.count)*Nt;_t!==null&&(Pt=Math.max(Pt,_t.start*Nt),fe=Math.min(fe,(_t.start+_t.count)*Nt)),Et!==null?(Pt=Math.max(Pt,0),fe=Math.min(fe,Et.count)):de!=null&&(Pt=Math.max(Pt,0),fe=Math.min(fe,de.count));let en=fe-Pt;if(en<0||en===1/0)return;ut.setup(G,k,mt,X,Et);let Ne,Le=Y;if(Et!==null&&(Ne=M.get(Et),Le=pt,Le.setIndex(Ne)),G.isMesh)k.wireframe===!0?(gt.setLineWidth(k.wireframeLinewidth*Me()),Le.setMode(O.LINES)):Le.setMode(O.TRIANGLES);else if(G.isLine){let Cn=k.linewidth;Cn===void 0&&(Cn=1),gt.setLineWidth(Cn*Me()),G.isLineSegments?Le.setMode(O.LINES):G.isLineLoop?Le.setMode(O.LINE_LOOP):Le.setMode(O.LINE_STRIP)}else G.isPoints?Le.setMode(O.POINTS):G.isSprite&&Le.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Le.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Cn=G._multiDrawStarts,Lt=G._multiDrawCounts,On=G._multiDrawCount,Se=Et?M.get(Et).bytesPerElement:1,Ys=kt.get(k).currentProgram.getUniforms();for(let In=0;In<On;In++)Ys.setValue(O,"_gl_DrawID",In),Le.render(Cn[In]/Se,Lt[In])}else if(G.isInstancedMesh)Le.renderInstances(Pt,en,G.count);else if(X.isInstancedBufferGeometry){let Cn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Lt=Math.min(X.instanceCount,Cn);Le.renderInstances(Pt,en,Lt)}else Le.render(Pt,en)};function Gf(S,U,X,k){B!==null&&S.isNodeMaterial&&B.setObject(k,S),ct===!0&&K.setState(S,X,!1),S.transparent===!0&&S.side===Ke&&S.forceSinglePass===!1?(S.side=Gn,S.needsUpdate=!0,ra(S,U,k),S.side=Ps,S.needsUpdate=!0,ra(S,U,k),S.side=Ke):ra(S,U,k)}this.compile=function(S,U,X=null){X===null&&(X=S),B!==null&&B.renderStart(S,U,X),w=Z.get(X),w.init(U),b.push(w),X.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),S!==X&&S.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),wt=this.localClippingEnabled,ct=K.init(this.clippingPlanes,wt),ct===!0&&K.setGlobalState(this.clippingPlanes,U),B!==null&&ft.render(w.state.shadowsArray,X,U);let k=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let _t=G.material;if(_t)if(Array.isArray(_t))for(let It=0;It<_t.length;It++){let mt=_t[It];Gf(mt,X,U,G),k.add(mt)}else Gf(_t,X,U,G),k.add(_t)}),w=b.pop(),B!==null&&B.renderEnd(),k},this.compileAsync=function(S,U,X=null){let k=this.compile(S,U,X);return new Promise(G=>{function _t(){if(k.forEach(function(It){let Et=kt.get(It).currentProgram;(Et===void 0||Et.isReady())&&k.delete(It)}),k.size===0){G(S);return}setTimeout(_t,10)}se.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let pu=null;function ng(S){pu&&pu(S)}function Vf(){qs.stop()}function Wf(){qs.start()}let qs=new Zm;qs.setAnimationLoop(ng),typeof self!="undefined"&&qs.setContext(self),this.setAnimationLoop=function(S){pu=S,ot.setAnimationLoop(S),S===null?qs.stop():qs.start()},ot.addEventListener("sessionstart",Vf),ot.addEventListener("sessionend",Wf),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(S,U);let X=ot.enabled===!0&&ot.isPresenting===!0,k=D!==null&&(st===null||X)&&D.begin(I,st);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(U),U=ot.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,U,st),w=Z.get(S,b.length),w.init(U),w.state.textureUnits=$t.getTextureUnits(),b.push(w),yt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?dt.setFromArrayCamera(U):tt.setFromProjectionMatrix(yt,di,U.reversedDepth),wt=this.localClippingEnabled,ct=K.init(this.clippingPlanes,wt),R=xt.get(S,x.length),R.init(),x.push(R),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let It=I.xr.getDepthSensingMesh();It!==null&&mu(It,U,-1/0,I.sortObjects)}mu(S,U,0,I.sortObjects),R.finish(),B!==null&&B.updateLights(w.state.lightsArray),I.sortObjects===!0&&R.sort(zt,Fe),ue=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,ue&&L.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),ct===!0&&K.beginShadows();let G=w.state.shadowsArray;if(ft.render(G,S,U),ct===!0&&K.endShadows(),(k&&D.hasRenderPass())===!1){let It=R.opaque,mt=R.transmissive;if(w.setupLights(),U.isArrayCamera){let Et=U.cameras;if(mt.length>0)for(let Nt=0,Jt=Et.length;Nt<Jt;Nt++){let de=Et[Nt];qf(It,mt,S,de)}ue&&L.render(S);for(let Nt=0,Jt=Et.length;Nt<Jt;Nt++){let de=Et[Nt];Xf(R,S,de,de.viewport)}}else mt.length>0&&qf(It,mt,S,U),ue&&L.render(S),Xf(R,S,U)}st!==null&&V===0&&($t.updateMultisampleRenderTarget(st),$t.updateRenderTargetMipmap(st)),k&&D.end(I),S.isScene===!0&&S.onAfterRender(I,S,U),ut.resetDefaultState(),W=-1,J=null,b.pop(),b.length>0?(w=b[b.length-1],$t.setTextureUnits(w.state.textureUnits),ct===!0&&K.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,B!==null&&B.renderEnd()};function mu(S,U,X,k){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){let It=U.isArrayCamera?dt:tt;if(!S.frustumCulled||S.intersectsFrustum(It)){k&&Ut.setFromMatrixPosition(S.matrixWorld).applyMatrix4(yt);let mt=rt.update(S),Et=S.material;Et.visible&&R.push(S,mt,Et,X,Ut.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let It=U.isArrayCamera?dt:tt;if(!S.frustumCulled||S.intersectsFrustum(It)){let mt=rt.update(S),Et=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ut.copy(S.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Ut.copy(mt.boundingSphere.center)),Ut.applyMatrix4(S.matrixWorld).applyMatrix4(yt)),Array.isArray(Et)){let Nt=mt.groups;for(let Jt=0,de=Nt.length;Jt<de;Jt++){let Pt=Nt[Jt],fe=Et[Pt.materialIndex];fe&&fe.visible&&R.push(S,mt,fe,X,Ut.z,Pt,U)}}else Et.visible&&R.push(S,mt,Et,X,Ut.z,null,U)}}}let _t=S.children;for(let It=0,mt=_t.length;It<mt;It++)mu(_t[It],U,X,k)}function Xf(S,U,X,k){let{opaque:G,transmissive:_t,transparent:It}=S;w.setupLightsView(X),ct===!0&&K.setGlobalState(I.clippingPlanes,X),k&&gt.viewport(et.copy(k)),G.length>0&&Ul(G,U,X),_t.length>0&&Ul(_t,U,X),It.length>0&&Ul(It,U,X),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function qf(S,U,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[k.id]===void 0){let Pt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[k.id]=new si(1,1,{generateMipmaps:!0,type:Pt?Ti:qn,minFilter:os,samples:Math.max(4,Pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let _t=w.state.transmissionRenderTarget[k.id],It=k.viewport||et;_t.setSize(It.z*I.transmissionResolutionScale,It.w*I.transmissionResolutionScale);let mt=I.getRenderTarget(),Et=I.getActiveCubeFace(),Nt=I.getActiveMipmapLevel();I.setRenderTarget(_t),I.getClearColor($),vt=I.getClearAlpha(),vt<1&&I.setClearColor(16777215,.5),I.clear(),ue&&L.render(X);let Jt=I.toneMapping;I.toneMapping=Ui;let de=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),w.setupLightsView(k),ct===!0&&K.setGlobalState(I.clippingPlanes,k),Ul(S,X,k),$t.updateMultisampleRenderTarget(_t),$t.updateRenderTargetMipmap(_t),se.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let fe=0,en=U.length;fe<en;fe++){let Ne=U[fe],{object:Le,geometry:Cn,material:Lt,group:On}=Ne;if(Lt.side===Ke&&Le.layers.test(k.layers)){let Se=Lt.side;Lt.side=Gn,Lt.needsUpdate=!0,Yf(Le,X,k,Cn,Lt,On),Lt.side=Se,Lt.needsUpdate=!0,Pt=!0}}Pt===!0&&($t.updateMultisampleRenderTarget(_t),$t.updateRenderTargetMipmap(_t))}I.setRenderTarget(mt,Et,Nt),I.setClearColor($,vt),de!==void 0&&(k.viewport=de),I.toneMapping=Jt}function Ul(S,U,X){let k=U.isScene===!0?U.overrideMaterial:null;for(let G=0,_t=S.length;G<_t;G++){let It=S[G],{object:mt,geometry:Et,group:Nt}=It,Jt=It.material;Jt.allowOverride===!0&&k!==null&&(Jt=k),mt.layers.test(X.layers)&&Yf(mt,U,X,Et,Jt,Nt)}}function Yf(S,U,X,k,G,_t){B!==null&&G.isNodeMaterial&&B.setObject(S,G),S.onBeforeRender(I,U,X,k,G,_t),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(I,U,X,k,S,_t),G.transparent===!0&&G.side===Ke&&G.forceSinglePass===!1?(G.side=Gn,G.needsUpdate=!0,I.renderBufferDirect(X,U,k,G,S,_t),G.side=Ps,G.needsUpdate=!0,I.renderBufferDirect(X,U,k,G,S,_t),G.side=Ke):I.renderBufferDirect(X,U,k,G,S,_t),S.onAfterRender(I,U,X,k,G,_t)}function $f(S){let U=0;for(let X of S)X.texture!==null&&U++;return U}function ra(S,U,X){U.isScene!==!0&&(U=ce);let k=kt.get(S),G=w.state.lights,_t=w.state.shadowsArray,It=G.state.version,mt=j.getParameters(S,G.state,_t,U,X,w.state.lightProbeGridArray),Et=j.getProgramCacheKey(mt),Nt=k.programs;k.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,k.fog=U.fog;let Jt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;k.envMap=C.get(S.envMap||k.environment,Jt),k.envMapRotation=k.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Nt===void 0&&(S.addEventListener("dispose",Ce),Nt=new Map,k.programs=Nt,k.programVariants=new Map);let de=Nt.get(Et);if(de!==void 0){if(k.currentProgram===de&&k.lightsStateVersion===It)return Jf(S,mt),de}else mt.uniforms=j.getUniforms(S),B!==null&&S.isNodeMaterial&&B.build(S,X,mt),S.onBeforeCompile(mt,I),de=j.acquireProgram(mt,Et),Nt.set(Et,de),k.uniforms=mt.uniforms;let Pt=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pt.clippingPlanes=K.uniform),Jf(S,mt),k.needsLights=og(S),k.lightsStateVersion=It,k.needsLights&&(Pt.ambientLightColor.value=G.state.ambient,Pt.lightProbe.value=G.state.probe,Pt.sunLights.value=G.state.sun,Pt.sunLightShadows.value=G.state.sunShadow,Pt.directionalLights.value=G.state.directional,Pt.directionalLightShadows.value=G.state.directionalShadow,Pt.spotLights.value=G.state.spot,Pt.spotLightShadows.value=G.state.spotShadow,Pt.rectAreaLights.value=G.state.rectArea,Pt.ltc_1.value=G.state.rectAreaLTC1,Pt.ltc_2.value=G.state.rectAreaLTC2,Pt.pointLights.value=G.state.point,Pt.pointLightShadows.value=G.state.pointShadow,Pt.hemisphereLights.value=G.state.hemi,Pt.sunShadowMatrix.value=G.state.sunShadowMatrix,Pt.sunShadowCascade.value=G.state.sunShadowCascade,Pt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Pt.spotLightMatrix.value=G.state.spotLightMatrix,Pt.spotLightMap.value=G.state.spotLightMap,Pt.pointShadowMatrix.value=G.state.pointShadowMatrix),k.numLightProbeGrids=$f(w.state.lightProbeGridArray),k.currentProgram=de,k.uniformsList=null,de}function ig(S,U,X,k,G){let _t=kt.get(S),It=_t.currentProgram.id+","+k+","+G,mt=_t.programVariants.get(It);return mt===void 0?(mt=ra(S,U,X),_t.programVariants.set(It,mt)):(_t.currentProgram=mt,_t.uniformsList=null,_t.outputColorSpace=k,_t.toneMapping=G),mt}function Zf(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=So.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Jf(S,U){let X=kt.get(S);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function sg(S,U,X,k,G){U.isScene!==!0&&(U=ce),$t.resetTextureUnits();let _t=U.fog,It=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?U.environment:null,mt=st===null?I.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:pe.workingColorSpace,Et=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Nt=C.get(k.envMap||It,Et),Jt=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,de=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Pt=!!X.morphAttributes.position,fe=!!X.morphAttributes.normal,en=!!X.morphAttributes.color,Ne=Ui;k.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Ne=I.toneMapping);let Le=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Cn=Le!==void 0?Le.length:0,Lt=kt.get(k),On=w.state.lights;if(ct===!0&&(wt===!0||S!==J)){let We=S===J&&k.id===W;K.setState(k,S,We)}let Se=!1,Ys=!1;k.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==On.state.version||G.isBatchedMesh&&Lt.batching===!1||!G.isBatchedMesh&&Lt.batching===!0||G.isBatchedMesh&&Lt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Lt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Lt.instancing===!1||!G.isInstancedMesh&&Lt.instancing===!0||G.isSkinnedMesh&&Lt.skinning===!1||!G.isSkinnedMesh&&Lt.skinning===!0||G.isInstancedMesh&&Lt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Lt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Lt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Lt.instancingMorph===!1&&G.morphTexture!==null||Lt.envMap!==Nt||k.fog===!0&&Lt.fog!==_t||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==K.numPlanes||Lt.numIntersection!==K.numIntersection)||Lt.vertexAlphas!==Jt||Lt.vertexTangents!==de||Lt.morphTargets!==Pt||Lt.morphNormals!==fe||Lt.morphColors!==en||Lt.morphTargetsCount!==Cn||Lt.numLightProbeGrids!==$f(w.state.lightProbeGridArray)?Se=!0:(Lt.outputColorSpace!==mt||Lt.toneMapping!==Ne)&&(Ys=!0):(Se=!0,Lt.__version=k.version);let In=Lt.currentProgram;(Se===!0||Ys===!0)&&(In=Ys===!0?ig(k,U,G,mt,Ne):ra(k,U,G),B&&k.isNodeMaterial&&B.onUpdateProgram(k,In,Lt));let Fl=!1,_s=!1,$s=!1,_e=In.getUniforms(),En=Lt.uniforms;if(gt.useProgram(In.program)&&(Fl=!0,_s=!0,$s=!0),k.id!==W&&(W=k.id,_s=!0),Fl||J!==S){gt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),_e.setValue(O,"projectionMatrix",S.projectionMatrix),_e.setValue(O,"viewMatrix",S.matrixWorldInverse);let un=_e.map.cameraPosition;un!==void 0&&un.setValue(O,Qt.setFromMatrixPosition(S.matrixWorld)),Pe.logarithmicDepthBuffer&&_e.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&_e.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),J!==S&&(J=S,_s=!0,$s=!0)}if(Lt.needsLights&&(On.state.sunShadowMap.length>0&&_e.setValue(O,"sunShadowMap",On.state.sunShadowMap,$t),On.state.directionalShadowMap.length>0&&_e.setValue(O,"directionalShadowMap",On.state.directionalShadowMap,$t),On.state.spotShadowMap.length>0&&_e.setValue(O,"spotShadowMap",On.state.spotShadowMap,$t),On.state.pointShadowMap.length>0&&_e.setValue(O,"pointShadowMap",On.state.pointShadowMap,$t)),G.isSkinnedMesh){_e.setOptional(O,G,"bindMatrix"),_e.setOptional(O,G,"bindMatrixInverse");let We=G.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),_e.setValue(O,"boneTexture",We.boneTexture,$t))}G.isBatchedMesh&&(_e.setOptional(O,G,"batchingTexture"),_e.setValue(O,"batchingTexture",G._matricesTexture,$t),_e.setOptional(O,G,"batchingIdTexture"),_e.setValue(O,"batchingIdTexture",G._indirectTexture,$t),_e.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&_e.setValue(O,"batchingColorTexture",G._colorsTexture,$t));let yi=X.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&Q.update(G,X,In),(_s||Lt.receiveShadow!==G.receiveShadow)&&(Lt.receiveShadow=G.receiveShadow,_e.setValue(O,"receiveShadow",G.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&U.environment!==null&&(En.envMapIntensity.value=U.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=nS()),_s){if(_e.setValue(O,"toneMappingExposure",I.toneMappingExposure),Lt.needsLights&&rg(En,$s),_t&&k.fog===!0&&ht.refreshFogUniforms(En,_t),ht.refreshMaterialUniforms(En,k,Mt,Bt,w.state.transmissionRenderTarget[S.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let We=v,un=0;for(let Yi of w.state.lightProbeGridArray)Yi.texture!==null&&(We.textures[un]=Yi.texture,We.min[un]=Yi.boundingBox.min,We.max[un]=Yi.boundingBox.max,We.resolution[un]=Yi.resolution,un++);for(let Yi in We)We[Yi].length=un;En.probesSH.value=We.textures,En.probesMin.value=We.min,En.probesMax.value=We.max,En.probesResolution.value=We.resolution}So.upload(O,Zf(Lt),En,$t)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(So.upload(O,Zf(Lt),En,$t),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&_e.setValue(O,"center",G.center),_e.setValue(O,"modelViewMatrix",G.modelViewMatrix),_e.setValue(O,"normalMatrix",G.normalMatrix),_e.setValue(O,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){let We=k.uniformsGroups;for(let un=0,Yi=We.length;un<Yi;un++){let Qf=We[un];Ft.update(Qf,In),Ft.bind(Qf,In)}}return In}function rg(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function og(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(S,U,X){let k=kt.get(S);k.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),kt.get(S.texture).__webglTexture=U,kt.get(S.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let X=kt.get(S);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,X=0){st=S,q=U,V=X;let k=null,G=!1,_t=!1;if(S){let mt=kt.get(S);if(mt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(O.FRAMEBUFFER,mt.__webglFramebuffer),et.copy(S.viewport),Rt.copy(S.scissor),Gt=S.scissorTest,gt.viewport(et),gt.scissor(Rt),gt.setScissorTest(Gt),W=-1;return}else if(mt.__webglFramebuffer===void 0)$t.setupRenderTarget(S);else if(mt.__hasExternalTextures)$t.rebindTextures(S,kt.get(S.texture).__webglTexture,kt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Jt=S.depthTexture;if(mt.__boundDepthTexture!==Jt){if(Jt!==null&&kt.has(Jt)&&(S.width!==Jt.image.width||S.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(S)}}let Et=S.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(_t=!0);let Nt=kt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Nt[U])?k=Nt[U][X]:k=Nt[U],G=!0):S.samples>0&&$t.useMultisampledRTT(S)===!1?k=kt.get(S).__webglMultisampledFramebuffer:Array.isArray(Nt)?k=Nt[X]:k=Nt,et.copy(S.viewport),Rt.copy(S.scissor),Gt=S.scissorTest}else et.copy(Vt).multiplyScalar(Mt).floor(),Rt.copy(ie).multiplyScalar(Mt).floor(),Gt=le;if(X!==0&&(k=N),gt.bindFramebuffer(O.FRAMEBUFFER,k)&&gt.drawBuffers(S,k),gt.viewport(et),gt.scissor(Rt),gt.setScissorTest(Gt),G){let mt=kt.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,mt.__webglTexture,X)}else if(_t){let mt=U;for(let Et=0;Et<S.textures.length;Et++){let Nt=kt.get(S.textures[Et]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Et,Nt.__webglTexture,X,mt)}}else if(S!==null&&X!==0){let mt=kt.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mt.__webglTexture,X)}W=-1};function Kf(S){let U=kt.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=Pe.textureFormatReadable(S.format),U.__typeReadable=Pe.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,X,k,G,_t,It,mt=0){if(!(S&&S.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=kt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&It!==void 0&&(Et=Et[It],Array.isArray(Et)&&(Et=Et[0])),Et){gt.bindFramebuffer(O.FRAMEBUFFER,Et);try{let Nt=S.textures[mt],Jt=Nt.format,de=Nt.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);let Pt=Kf(Nt);if(Pt.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-k&&X>=0&&X<=S.height-G&&O.readPixels(U,X,k,G,at.convert(Jt),at.convert(de),_t)}finally{let Nt=st!==null?kt.get(st).__webglFramebuffer:null;gt.bindFramebuffer(O.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(S,U,X,k,G,_t,It,mt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=kt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&It!==void 0&&(Et=Et[It],Array.isArray(Et)&&(Et=Et[0])),Et)if(U>=0&&U<=S.width-k&&X>=0&&X<=S.height-G){gt.bindFramebuffer(O.FRAMEBUFFER,Et);let Nt=S.textures[mt],Jt=Nt.format,de=Nt.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);let Pt=Kf(Nt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,fe),O.bufferData(O.PIXEL_PACK_BUFFER,_t.byteLength,O.STREAM_READ),O.readPixels(U,X,k,G,at.convert(Jt),at.convert(de),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let en=st!==null?kt.get(st).__webglFramebuffer:null;gt.bindFramebuffer(O.FRAMEBUFFER,en);let Ne=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await pm(O,Ne,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,fe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_t),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(fe),O.deleteSync(Ne),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,X=0){let k=Math.pow(2,-X),G=Math.floor(S.image.width*k),_t=Math.floor(S.image.height*k),It=U!==null?U.x:0,mt=U!==null?U.y:0;$t.setTexture2D(S,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,It,mt,G,_t),gt.unbindTexture()},this.copyTextureToTexture=function(S,U,X=null,k=null,G=0,_t=0){let It,mt,Et,Nt,Jt,de,Pt,fe,en,Ne=S.isCompressedTexture?S.mipmaps[_t]:S.image;if(X!==null)It=X.max.x-X.min.x,mt=X.max.y-X.min.y,Et=X.isBox3?X.max.z-X.min.z:1,Nt=X.min.x,Jt=X.min.y,de=X.isBox3?X.min.z:0;else{let _e=Math.pow(2,-G);It=Math.floor(Ne.width*_e),mt=Math.floor(Ne.height*_e),S.isDataArrayTexture?Et=Ne.depth:S.isData3DTexture?Et=Math.floor(Ne.depth*_e):Et=1,Nt=0,Jt=0,de=0}k!==null?(Pt=k.x,fe=k.y,en=k.z):(Pt=0,fe=0,en=0);let Le=at.convert(U.format),Cn=at.convert(U.type),Lt;U.isData3DTexture?($t.setTexture3D(U,0),Lt=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?($t.setTexture2DArray(U,0),Lt=O.TEXTURE_2D_ARRAY):($t.setTexture2D(U,0),Lt=O.TEXTURE_2D),gt.activeTexture(O.TEXTURE0),gt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),gt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),gt.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let On=gt.getParameter(O.UNPACK_ROW_LENGTH),Se=gt.getParameter(O.UNPACK_IMAGE_HEIGHT),Ys=gt.getParameter(O.UNPACK_SKIP_PIXELS),In=gt.getParameter(O.UNPACK_SKIP_ROWS),Fl=gt.getParameter(O.UNPACK_SKIP_IMAGES);gt.pixelStorei(O.UNPACK_ROW_LENGTH,Ne.width),gt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ne.height),gt.pixelStorei(O.UNPACK_SKIP_PIXELS,Nt),gt.pixelStorei(O.UNPACK_SKIP_ROWS,Jt),gt.pixelStorei(O.UNPACK_SKIP_IMAGES,de);let _s=S.isDataArrayTexture||S.isData3DTexture,$s=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let _e=kt.get(S),En=kt.get(U),yi=kt.get(_e.__renderTarget),We=kt.get(En.__renderTarget);gt.bindFramebuffer(O.READ_FRAMEBUFFER,yi.__webglFramebuffer),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let un=0;un<Et;un++)_s&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,kt.get(S).__webglTexture,G,de+un),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,kt.get(U).__webglTexture,_t,en+un)),O.blitFramebuffer(Nt,Jt,Nt+It,Jt+mt,Pt,fe,Pt+It,fe+mt,O.DEPTH_BUFFER_BIT,O.NEAREST);gt.bindFramebuffer(O.READ_FRAMEBUFFER,null),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||kt.has(S)){let _e=kt.get(S),En=kt.get(U);gt.bindFramebuffer(O.READ_FRAMEBUFFER,P),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let yi=0;yi<Et;yi++)_s?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_e.__webglTexture,G,de+yi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_e.__webglTexture,G),$s?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,En.__webglTexture,_t,en+yi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,En.__webglTexture,_t),G!==0?O.blitFramebuffer(Nt,Jt,Nt+It,Jt+mt,Pt,fe,Pt+It,fe+mt,O.COLOR_BUFFER_BIT,O.NEAREST):$s?O.copyTexSubImage3D(Lt,_t,Pt,fe,en+yi,Nt,Jt,It,mt):O.copyTexSubImage2D(Lt,_t,Pt,fe,Nt,Jt,It,mt);gt.bindFramebuffer(O.READ_FRAMEBUFFER,null),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else $s?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(Lt,_t,Pt,fe,en,It,mt,Et,Le,Cn,Ne.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Lt,_t,Pt,fe,en,It,mt,Et,Le,Ne.data):O.texSubImage3D(Lt,_t,Pt,fe,en,It,mt,Et,Le,Cn,Ne):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_t,Pt,fe,It,mt,Le,Cn,Ne.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_t,Pt,fe,Ne.width,Ne.height,Le,Ne.data):O.texSubImage2D(O.TEXTURE_2D,_t,Pt,fe,It,mt,Le,Cn,Ne);gt.pixelStorei(O.UNPACK_ROW_LENGTH,On),gt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Se),gt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ys),gt.pixelStorei(O.UNPACK_SKIP_ROWS,In),gt.pixelStorei(O.UNPACK_SKIP_IMAGES,Fl),_t===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Lt),gt.unbindTexture()},this.initRenderTarget=function(S){kt.get(S).__webglFramebuffer===void 0&&$t.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?$t.setTextureCube(S,0):S.isData3DTexture?$t.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?$t.setTexture2DArray(S,0):$t.setTexture2D(S,0),gt.unbindTexture()},this.resetState=function(){q=0,V=0,st=null,gt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var pi=[{k:"cab",n:"\u9AD8\u9E97\u83DC",hand:24,bulk:.22},{k:"ten",n:"\u5929\u304B\u3059",hand:9,bulk:.05},{k:"gin",n:"\u7D05\u8591",hand:7,bulk:.02},{k:"oni",n:"\u8525\u82B1",hand:12,bulk:.03},{k:"ebi",n:"\u8766\u4EC1",hand:3,bulk:.08},{k:"ika",n:"\u9B77\u9B5A",hand:3,bulk:.08},{k:"tako",n:"\u7AE0\u9B5A",hand:3,bulk:.08},{k:"corn",n:"\u7389\u7C73",hand:10,bulk:.05},{k:"chz",n:"\u8D77\u53F8",hand:8,bulk:.06},{k:"mochi",n:"\u9EBB\u7CEC",hand:4,bulk:.07},{k:"kim",n:"\u6CE1\u83DC",hand:5,bulk:.06},{k:"mnt",n:"\u660E\u592A\u5B50",hand:3,bulk:.05}],li=Object.fromEntries(pi.map(i=>[i.k,i.n])),a0=[{k:"sauce",n:"\u5FA1\u597D\u71D2\u91AC",tool:"brush"},{k:"mayo",n:"\u7F8E\u4E43\u6ECB",tool:"bottle"},{k:"hot",n:"\u8FA3\u7F8E\u4E43\u6ECB",tool:"bottle"}],Xd=[{k:"nori",n:"\u6D77\u82D4\u7C89"},{k:"kat",n:"\u67F4\u9B5A\u7247"},{k:"tgin",n:"\u7D05\u8591\u7D72"}],lr=[{id:"fly",t:"\u98DB\u5929\u5927\u962A\u71D2",e:"\u{1F680}",h:"\u7FFB\u9762\u7684\u6642\u5019\u2026\u2026\u529B\u6C23\u4E5F\u592A\u5927\u4E86\u5427\uFF1F",c:i=>i.flip==="fly",say:["\u5B83\u98DB\u8D77\u4F86\u7684\u90A3\u4E00\u77AC\u9593\uFF0C\u6211\u770B\u898B\u4E86\u81EA\u7531","\u9435\u677F\u8AAA\uFF1A\u4F60\u56DE\u4F86\u5566","\u5728\u7A7A\u4E2D\u8F49\u4E86\u4E00\u5708\u534A\uFF0C\u843D\u5730\u9084\u6709\u9EDE\u5E25"]},{id:"burn",t:"\u70AD\u70E4\u5927\u962A\u71D2",e:"\u{1F525}",h:"\u6709\u6C92\u6709\u53EF\u80FD\u2026\u2026\u714E\u592A\u4E45\u4E86\uFF1F",c:i=>i.b1>1.12||i.b2>1.25,say:["\u9019\u4E0D\u662F\u7126\u6389\uFF0C\u9019\u662F\u70AD\u706B\u98A8\u5473","\u54AC\u4E0B\u53BB\u6703\u767C\u51FA\u5580\u6ECB\u5580\u6ECB\u7684\u8072\u97F3","\u9694\u58C1\u684C\u4EE5\u70BA\u6211\u5011\u5728\u70E4\u8089"]},{id:"raw",t:"\u751F\u751F\u7684\u5927\u962A\u71D2",e:"\u{1F95A}",h:"\u9084\u6C92\u719F\u5C31\u6025\u8457\u7FFB\u9762\u6703\u600E\u6A23\uFF1F",c:i=>i.b1<.28,say:["\u9EB5\u7CCA\u9084\u5728\u6D41\u52D5\uFF0C\u5B83\u9084\u6C92\u6E96\u5099\u597D\u9762\u5C0D\u4E16\u754C","\u5916\u9762\u770B\u8D77\u4F86\u9084\u884C\uFF0C\u88E1\u9762\u5728\u5192\u6CE1","\u9019\u53EB\u534A\u719F\u6D41\u5FC3\uFF0C\u807D\u8D77\u4F86\u6BD4\u8F03\u9AD8\u7D1A"]},{id:"fold",t:"\u647A\u7D19\u5927\u962A\u71D2",e:"\u{1F4C4}",h:"\u7FFB\u9762\u6642\u624B\u8EDF\u4E86\u4E00\u4E0B\u2026\u2026",c:i=>i.flip==="fold",say:["\u7FFB\u5230\u4E00\u534A\u5C31\u653E\u68C4\u4E86\uFF0C\u8DDF\u6211\u7684\u4EBA\u751F\u4E00\u6A23","\u5C0D\u6298\u8D77\u4F86\u525B\u597D\u53EF\u4EE5\u62FF\u8457\u8D70","\u9019\u662F\u5927\u962A\u71D2\uFF0C\u4E5F\u662F\u53EF\u9E97\u9905"]},{id:"soup",t:"\u9EB5\u7CCA\u6E6F",e:"\u{1F963}",h:"\u9AD8\u6E6F\u662F\u4E0D\u662F\u5012\u592A\u591A\u4E86\uFF1F",c:i=>i.ratio>1.7,say:["\u5B83\u5728\u9435\u677F\u4E0A\u6D41\u6210\u4E86\u4E00\u689D\u6CB3","\u7528\u6E6F\u5319\u5403\u4E5F\u53EF\u4EE5","\u9AD8\u6E6F\u5473\u5F88\u8DB3\uFF0C\u5F62\u72C0\u5F88\u81EA\u7531"]},{id:"brick",t:"\u5927\u962A\u71D2\u78DA",e:"\u{1F9F1}",h:"\u9EB5\u7C89\u653E\u8D85\u591A\uFF0C\u9AD8\u6E6F\u537B\u5F88\u5C11",c:i=>i.ratio<.5,say:["\u53EF\u4EE5\u62FF\u4F86\u84CB\u623F\u5B50","\u5BC6\u5EA6\u5F88\u9AD8\uFF0C\u4E00\u53E3\u9802\u4E09\u53E3","\u54AC\u4E0B\u53BB\u7684\u6642\u5019\u7259\u9F52\u5728\u601D\u8003\u4EBA\u751F"]},{id:"fridge",t:"\u51B0\u7BB1\u6E05\u7A7A\u71D2",e:"\u{1F9CA}",h:"\u628A\u6599\u53F0\u4E0A\u7684\u6599\u5168\u90E8\u90FD\u52A0\u9032\u53BB",c:i=>i.kinds>=9,say:["\u6BCF\u4E00\u53E3\u90FD\u662F\u4E0D\u540C\u7684\u9A5A\u559C","\u51B0\u7BB1\u8AAA\u8B1D\u8B1D\u4F60","\u9019\u4E0D\u662F\u5927\u962A\u71D2\uFF0C\u9019\u662F\u4E00\u5834\u6D3E\u5C0D"]},{id:"tsunami",t:"\u91AC\u6C41\u6D77\u562F",e:"\u{1F30A}",h:"\u91AC\u6C41\u5237\u5230\u770B\u4E0D\u898B\u9EB5\u7CCA",c:i=>i.sauceCov>.93,say:["\u91AC\u6C41\u591A\u5230\u53EF\u4EE5\u6E38\u6CF3","\u4E0B\u9762\u6709\u5927\u962A\u71D2\u55CE\uFF1F\u6211\u76F8\u4FE1\u6709","\u5FA1\u597D\u71D2\u91AC\u7684\u516C\u53F8\u6703\u60F3\u8ACB\u4F60\u4EE3\u8A00"]},{id:"snow",t:"\u7F8E\u4E43\u6ECB\u96EA\u539F",e:"\u26C4",h:"\u7F8E\u4E43\u6ECB\u64E0\u5230\u6EFF\u51FA\u4F86",c:i=>i.mayoCov>.45,say:["\u4E00\u7247\u767D\u832B\u832B\uFF0C\u597D\u4E7E\u6DE8","\u7F8E\u4E43\u6ECB\u661F\u4EBA\u6703\u5F88\u559C\u6B61","\u9019\u662F\u51AC\u5929\u9650\u5B9A\u53E3\u5473"]},{id:"naked",t:"\u7D20\u984F\u5927\u962A\u71D2",e:"\u{1F636}",h:"\u4EC0\u9EBC\u91AC\u90FD\u4E0D\u5237\u6703\u600E\u6A23\uFF1F",c:i=>i.sauceCov<.04&&i.mayoCov<.02,say:["\u7D20\u984F\u4E5F\u5F88\u6709\u81EA\u4FE1","\u539F\u5473\u6D3E\u7684\u52DD\u5229","\u5B83\u5728\u7B49\u4F60\u6C7A\u5B9A\u8981\u4E0D\u8981\u6DCB\u91AC"]},{id:"meadow",t:"\u6D77\u82D4\u8349\u539F",e:"\u{1F33F}",h:"\u6D77\u82D4\u7C89\u6492\u597D\u6492\u6EFF",c:i=>i.nori>.6,say:["\u7DA0\u5F97\u50CF\u6625\u5929\u7684\u6CB3\u5824","\u5403\u5B8C\u8A18\u5F97\u7167\u93E1\u5B50\u770B\u7259\u9F52","\u6D77\u82D4\u7C89\u7684\u9999\u6C23\u5148\u5230\u4E86"]},{id:"dance",t:"\u67F4\u9B5A\u4E4B\u821E",e:"\u{1F483}",h:"\u67F4\u9B5A\u7247\u591A\u5230\u53EF\u4EE5\u958B\u821E\u6703",c:i=>i.kat>=90,say:["\u67F4\u9B5A\u7247\u5728\u71B1\u6C23\u4E0A\u8DF3\u5F97\u597D\u958B\u5FC3","\u5B83\u5011\u5728\u8DF3\u821E\uFF0C\u4F60\u5728\u6D41\u53E3\u6C34","\u9019\u4EFD\u7684\u67F4\u9B5A\u7247\u6BD4\u9EB5\u7CCA\u9084\u591A"]},{id:"kimchi",t:"\u8C5A\u6CE1\u83DC\u71D2",e:"\u{1F336}\uFE0F",h:"\u8C6C\u4E94\u82B1\u52A0\u4E0A\u67D0\u7A2E\u97D3\u570B\u7684\u597D\u670B\u53CB",c:i=>i.pork>0&&i.mix.kim,say:["\u9178\u8FA3\u914D\u8C6C\u6CB9\uFF0C\u5B8C\u7F8E\u7684\u5A5A\u59FB","\u5927\u962A\u548C\u9996\u723E\u63E1\u624B\u4E86","\u914D\u4E00\u676F\u51B0\u5564\u9152\u525B\u525B\u597D"]},{id:"mochichz",t:"\u9EBB\u7CEC\u8D77\u53F8\u71D2",e:"\u{1F9C0}",h:"\u8EDF\u8EDF\u7684\u52A0\u4E0A\u6703\u727D\u7D72\u7684",c:i=>i.mix.mochi&&i.mix.chz,say:["\u54AC\u4E0B\u53BB\u62C9\u51FA\u4E00\u689D\u9577\u9577\u7684\u7D72","Q \u5F48\u53C8\u727D\u7D72\uFF0C\u7F6A\u60E1\u611F\u6EFF\u5206","\u9019\u662F\u95DC\u897F\u4EBA\u7684\u5FC3\u982D\u597D"]},{id:"mentai",t:"\u660E\u592A\u5B50\u8D77\u53F8\u71D2",e:"\u{1F41F}",h:"\u9E79\u9E79\u7684\u9B5A\u5375\u914D\u4E0A\u8D77\u53F8",c:i=>i.mix.mnt&&i.mix.chz,say:["\u9E79\u9999\u8DDF\u5976\u9999\u6253\u6210\u4E00\u7247","\u535A\u591A\u548C\u5927\u962A\u7684\u53CB\u60C5","\u660E\u592A\u5B50\u5728\u8D77\u53F8\u88E1\u6E38\u6CF3"]},{id:"sea",t:"\u6D77\u9BAE\u8C6A\u83EF\u71D2",e:"\u{1F990}",h:"\u628A\u6D77\u88E1\u7684\u670B\u53CB\u90FD\u8ACB\u4F86\uFF08\u81F3\u5C11\u5169\u7A2E\uFF09",c:i=>(i.mix.ebi?1:0)+(i.mix.ika?1:0)+(i.mix.tako?1:0)>=2,say:["\u4E00\u53E3\u5403\u5230\u6574\u7247\u6D77","\u8766\u5B50\u548C\u9B77\u9B5A\u5728\u88E1\u9762\u958B\u540C\u5B78\u6703","\u6F01\u592B\u770B\u4E86\u6703\u9EDE\u982D"]},{id:"meat",t:"\u8C6C\u4E94\u82B1\u6EFF\u8F09",e:"\u{1F437}",h:"\u8C6C\u4E94\u82B1\u92EA\u5230\u770B\u4E0D\u898B\u9EB5\u7CCA",c:i=>i.pork>=6,say:["\u9019\u662F\u8089\uFF0C\u9806\u4FBF\u6709\u4E00\u9EDE\u5927\u962A\u71D2","\u8C6C\u6CB9\u9999\u98C4\u5230\u9580\u5916\u4E86","\u4ECA\u5929\u5C31\u653E\u7E31\u4E00\u4E0B\u5427"]},{id:"cabbage",t:"\u6E05\u723D\u9AD8\u9E97\u83DC\u71D2",e:"\u{1F96C}",h:"\u53EA\u52A0\u9AD8\u9E97\u83DC\u3001\u4E0D\u52A0\u8089",c:i=>i.kinds===1&&i.mix.cab&&i.pork===0,say:["\u6A38\u7D20\u4F46\u5F88\u5BE6\u5728","\u9AD8\u9E97\u83DC\u7684\u751C\u5473\u5168\u90FD\u51FA\u4F86\u4E86","\u5065\u5EB7\u5230\u53EF\u4EE5\u62FF\u53BB\u7D66\u5ABD\u5ABD\u770B"]},{id:"mini",t:"\u8FF7\u4F60\u5927\u962A\u71D2",e:"\u{1F90F}",h:"\u9EB5\u7C89\u53EA\u653E\u4E00\u9EDE\u9EDE",c:i=>i.area<1.2,say:["\u4E00\u53E3\u5C31\u5403\u5B8C\u4E86","\u53EF\u611B\u5230\u6368\u4E0D\u5F97\u5403","\u9019\u662F\u7D66\u5009\u9F20\u7684\u5927\u962A\u71D2\u55CE"]},{id:"giant",t:"\u5DE8\u7121\u9738\u5927\u962A\u71D2",e:"\u{1F5FB}",h:"\u505A\u4E00\u4EFD\u9435\u677F\u5FEB\u653E\u4E0D\u4E0B\u7684",c:i=>i.area>3,say:["\u56DB\u500B\u4EBA\u4E00\u8D77\u5403\u90FD\u5403\u4E0D\u5B8C","\u9435\u677F\u8AAA\u5B83\u6709\u9EDE\u64E0","\u9019\u4EFD\u53EF\u4EE5\u5403\u5230\u660E\u5929"]},{id:"cloud",t:"\u84EC\u9B06\u96F2\u6735\u71D2",e:"\u2601\uFE0F",h:"\u84CB\u4E0A\u934B\u84CB\u60B6\u4E00\u4E0B",c:i=>i.lid>3&&i.score>=65,say:["\u8EDF\u7DBF\u7DBF\u7684\uFF0C\u50CF\u5728\u5403\u96F2","\u934B\u84CB\u60B6\u51FA\u4F86\u7684\u84EC\u9B06\u611F","\u7528\u7B77\u5B50\u58D3\u4E0B\u53BB\u6703\u5F48\u56DE\u4F86"]},{id:"moon",t:"\u6EFF\u6708\u5927\u962A\u71D2",e:"\u{1F315}",h:"\u5713\u5230\u50CF\u6EFF\u6708\uFF0C\u800C\u4E14\u714E\u5F97\u525B\u525B\u597D",c:i=>i.round>=.93&&i.flip==="ok"&&i.score>=85,say:["\u5713\u5F97\u50CF\u4E2D\u79CB\u7BC0\u7684\u6708\u4EAE","\u8001\u95C6\u8AAA\u4F60\u53EF\u4EE5\u4F86\u6253\u5DE5\u4E86","\u9019\u4E00\u4EFD\u53EF\u4EE5\u62CD\u7167\u653E\u83DC\u55AE"]},{id:"classic",t:"\u7D93\u5178\u5927\u962A\u71D2",e:"\u{1F95E}",h:"\u597D\u597D\u505A\u4E00\u4EFD\u6B63\u7D71\u7684",c:i=>i.score>=60,say:["\u5C31\u662F\u9019\u500B\u5473\u9053\uFF01","\u5916\u9165\u5167\u8EDF\uFF0C\u91AC\u9999\u56DB\u6EA2","\u5927\u962A\u7684\u963F\u59E8\u770B\u4E86\u6703\u8AAA\u300C\u4E0D\u932F\u5594\u300D"]},{id:"free",t:"\u81EA\u7531\u5927\u962A\u71D2",e:"\u{1F3A8}",h:"\u505A\u4EC0\u9EBC\u90FD\u53EF\u4EE5",c:()=>!0,say:["\u9019\u662F\u4E00\u4EFD\u5F88\u6709\u500B\u6027\u7684\u5927\u962A\u71D2","\u6BCF\u4E00\u53E3\u90FD\u662F\u4F60\u7684\u98A8\u683C","\u96D6\u7136\u6709\u9EDE\u602A\uFF0C\u4F46\u662F\u5F88\u597D\u5403"]}],YE=Object.fromEntries(lr.map(i=>[i.id,i]));var lf={};lg(lf,{bottle:()=>xl,brush:()=>nf,chopsticks:()=>ef,egg:()=>Gh,eggBasket:()=>tf,flourBox:()=>jd,katBag:()=>rf,katGeo:()=>$d,lid:()=>Jd,lumpy:()=>mi,mesh:()=>Kt,mixBowl:()=>Kd,pieceGeo:()=>qd,pieceMat:()=>Yd,pitcher:()=>Qd,plate:()=>of,porkMap:()=>af,rnd:()=>ml,rr:()=>cr,scoop:()=>h0,shaker:()=>sf,smallBowl:()=>Hh,spatula:()=>kh,std:()=>be,steel:()=>Zd,tex:()=>To,woodM:()=>gl});var l0=11,ml=()=>(l0=l0*16807%2147483647)/2147483647,cr=(i,t)=>i+(t-i)*ml(),be=(i,t)=>new nr(Object.assign({color:i,roughness:.55,metalness:0},t||{}));function Kt(i,t,e=!0,n=!0){let s=new mn(i,t);return s.castShadow=e,s.receiveShadow=n,s}function To(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new As(s);return r.colorSpace=fn,r.anisotropy=4,n&&(r.wrapS=r.wrapT=Es,r.repeat.set(n[0],n[1])),r}function mi(i,t,e){let n=i.attributes.position,s=new A;for(let r=0;r<n.count;r++){s.fromBufferAttribute(n,r);let o=s.clone().normalize();s.multiplyScalar(1+t*(Math.sin(o.x*3.1+e)*Math.sin(o.y*2.7+e*2)+.5*Math.sin(o.z*5.3+e*3))),n.setXYZ(r,s.x,s.y,s.z)}return i.computeVertexNormals(),i}function Yn(i,t){let e=i.attributes.position,n=new Float32Array(e.count*3),s=new qt,r=new A;for(let o=0;o<e.count;o++){r.fromBufferAttribute(e,o);let a=typeof t=="function"?t(r,o):t;s.set(a),n[o*3]=s.r,n[o*3+1]=s.g,n[o*3+2]=s.b}return i.setAttribute("color",new rn(n,3)),i}function $n(i){i=i.index?i.toNonIndexed():i;for(let t of Object.keys(i.attributes))t!=="position"&&t!=="normal"&&t!=="color"&&i.deleteAttribute(t);return i}function c0(i){let t=i.map($n),e=t.reduce((s,r)=>s+r.attributes.position.count,0),n=new qe;for(let s of["position","normal","color"]){let r=new Float32Array(e*3),o=0;for(let a of t){let l=a.attributes[s];l?r.set(l.array,o):r.fill(1,o,o+a.attributes.position.count*3),o+=a.attributes.position.count*3}n.setAttribute(s,new rn(r,3))}return n}function qd(i){switch(i){case"cab":{let t=new He(.12,.007,.018,6,1,1),e=t.attributes.position;for(let n=0;n<e.count;n++)e.setY(n,e.getY(n)+.012*Math.sin(e.getX(n)*30));return t.computeVertexNormals(),Yn($n(t),"#e4efc0")}case"ten":return Yn($n(mi(new $a(.02,0),.25,2).scale(1,.65,1.1)),"#e8bf72");case"gin":return Yn($n(new He(.075,.006,.011)),"#d9324a");case"oni":return Yn($n(new bi(.014,.0055,4,9).rotateX(Math.PI/2)),t=>Math.abs(t.x)>.012?"#3f8f2c":"#6fb34a");case"ebi":{let t=[];for(let n=0;n<7;n++){let s=-.3+n*.6,r=.07,o=mi(new gn(.034-n*.003,8,5),.08,n).scale(1.15,.78,1).translate(Math.cos(s)*r,0,Math.sin(s)*r);t.push(Yn($n(o),a=>a.y>.008?n%2?"#f6b59a":"#f08a62":"#fbe3d6"))}let e=-.3+7*.6;for(let n of[-1,1])t.push(Yn($n(new tr(.02,.065,3,1).rotateZ(Math.PI/2).rotateY(n*.5).scale(1,.35,1).translate(Math.cos(e)*.07+.01,0,Math.sin(e)*.07+n*.012)),"#e0543a"));return c0(t)}case"ika":return Yn($n(mi(new bi(.056,.018,6,16),.06,1).rotateX(Math.PI/2).scale(1,.75,1)),t=>t.y>.008?"#e3c8d2":"#f6efe8");case"tako":return Yn($n(mi(new Oa(.034,1),.18,3).scale(1.1,.8,1)),t=>t.y>.004?"#8e2f3a":t.y>-.008?"#c56a6a":"#f2e7de");case"corn":return Yn($n(mi(new gn(.019,6,5),.1,4).scale(1,.8,1.15)),"#f2c230");case"chz":return Yn($n(mi(new ao(.011,.07,2,6),.14,2).rotateZ(Math.PI/2).scale(1,.55,1.3)),"#f5d061");case"mochi":return Yn($n(mi(new He(.065,.045,.065,3,3,3),.12,2)),"#f6f1e6");case"kim":{let t=new Xn(.1,.07,6,4),e=t.attributes.position;for(let s=0;s<e.count;s++)e.setZ(s,.012*Math.sin(e.getX(s)*40+e.getY(s)*20));t.rotateX(-Math.PI/2),t.computeVertexNormals();let n=t.clone().scale(1,-1,1);return n.index&&n.index.array.reverse(),Yn(c0([t,n]),s=>s.x<-.025?"#ead9a8":"#c8432b")}case"mnt":return Yn($n(mi(new ao(.02,.05,3,8),.1,5).rotateZ(Math.PI/2).scale(1,.7,1)),(t,e)=>e%7===0?"#f7b2b8":"#e2576a")}}function Yd(){return be(16777215,{vertexColors:!0,roughness:.42})}function $d(){let i=new Xn(.09,.06,7,4),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),s=t.getY(e);t.setZ(e,.006*Math.sin(n*70)+.022*(s/.03)**2+.01*(n/.045)**2)}return i.rotateX(-Math.PI/2),i.computeVertexNormals(),Yn($n(i),(e,n)=>["#ecd0b4","#dcb08e","#f3dcc6","#c9946e","#e6bfa0"][n%5])}var hr=.008,Zd=()=>be(14078667,{metalness:.9,roughness:.25,envMapIntensity:2}),iS=To(256,64,(i,t,e)=>{i.fillStyle="#7a4a26",i.fillRect(0,0,t,e);for(let n=0;n<40;n++){i.strokeStyle=`rgba(40,20,8,${cr(.15,.4)})`,i.lineWidth=cr(1,2.5),i.beginPath();let s=ml()*e;i.moveTo(0,s),i.lineTo(t,s+cr(-4,4)),i.stroke()}}),gl=()=>be(16777215,{map:iS,roughness:.5});function kh(){let i=new Ee,t=Zd(),e=new ho;e.moveTo(-.2,0),e.lineTo(.2,0),e.lineTo(.2,.26),e.quadraticCurveTo(.2,.3,.16,.3),e.lineTo(.05,.3),e.lineTo(.035,.36),e.lineTo(-.035,.36),e.lineTo(-.05,.3),e.lineTo(-.16,.3),e.quadraticCurveTo(-.2,.3,-.2,.26),e.closePath();let n=Kt(new Ya(e,{depth:.008,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1}),t);n.rotation.x=-Math.PI/2,i.add(n),i.add(Kt(new Za(new co([new A(0,.01,-.36),new A(0,.05,-.46),new A(0,.13,-.56)]),12,.012,6),t));let s=Kt(new sn(.032,.036,.42,14),gl());s.position.set(0,.245,-.76),s.rotation.x=-1.05,i.add(s);let r=Kt(new sn(.037,.037,.03,14),t);return r.position.set(0,.13,-.56),r.rotation.x=-1.05,i.add(r),i.scale.setScalar(1.55),i}function Jd(){let i=new Ee,t=be(14473424,{metalness:.92,roughness:.18,envMapIntensity:2.2,side:Ke}),e=[];for(let o=0;o<=16;o++){let a=o/16;e.push(new it(1.3*Math.sin(a*Math.PI/2)+1e-4,.42*Math.cos(a*Math.PI/2)))}i.add(Kt(new oi(e,48),t));let n=Kt(new bi(1.3,.018,8,48),t);n.rotation.x=Math.PI/2,i.add(n);let s=Kt(new sn(.07,.09,.08,16),be(2759184,{roughness:.4}));s.position.y=.46,i.add(s);let r=Kt(new gn(.1,16,10,0,Math.PI*2,0,Math.PI/2).scale(1,.5,1),be(2759184,{roughness:.35}));return r.position.y=.5,i.add(r),i}function Kd(){let i=new Ee,t=be(13617858,{metalness:.88,roughness:.22,envMapIntensity:2,side:Ke}),e=[new it(.001,0)];for(let s=0;s<=16;s++){let r=s/16;e.push(new it(.2+.32*Math.sin(r*Math.PI/2),.36*(1-Math.cos(r*Math.PI/2))))}i.add(Kt(new oi(e,48).translate(0,hr,0),t));let n=Kt(new bi(.52,.014,8,48),t);return n.rotation.x=Math.PI/2,n.position.y=.36+hr,i.add(n),i}var sS=[["#2d4766","#e9e2d4","#f2ede2"],["#e6dcc6","#efe8da","#8a5a34"],["#6e3f24","#e7dccb","#3a2214"],["#e6dcc6","#efe8da","#2d4766"]];function Hh(i,t=.24){let e=sS[i%4],n=new Ee,s=[];for(let a=0;a<=6;a++){let l=a/6;s.push(new it(t*(.56+.44*Math.sin(l*Math.PI/2)),t*.66*l))}let r=s.slice().reverse().map(a=>new it(a.x-.014,Math.max(t*.1,a.y)));r.push(new it(.001,t*.1)),s.unshift(new it(.001,0)),n.add(Kt(new oi(s,24).translate(0,hr,0),be(e[0],{roughness:.25})),Kt(new oi(r,24).translate(0,hr,0),be(e[1],{roughness:.3,side:Ke})));let o=Kt(new bi(t,.009,4,24),be(e[2],{roughness:.3}));return o.rotation.x=Math.PI/2,o.position.y=t*.66+hr,n.add(o),n}function Qd(){let i=new Ee,t=be(5929610,{roughness:.28}),e=[[.001,0],[.16,0],[.19,.05],[.2,.18],[.17,.3],[.13,.36],[.135,.4],[.12,.4],[.11,.36]].map(o=>new it(o[0],o[1]));i.add(Kt(new oi(e,32).translate(0,hr,0),t));let n=Kt(new tr(.045,.14,12,1,!0).rotateZ(-Math.PI/2-.5),t);n.position.set(.16,.37,0),i.add(n);let s=Kt(new bi(.09,.02,8,16,Math.PI*1.2),t);s.position.set(-.2,.2,0),s.rotation.z=Math.PI/2+.6,i.add(s);let r=Kt(new rs(.12,24).rotateX(-Math.PI/2),be(13213786,{roughness:.08,transparent:!0,opacity:.9}),!1);return r.position.y=.35,i.add(r),i.userData.spout=new A(.23,.39,0),i}function jd(){let i=new Ee,t=gl(),e=.62,n=.46,s=.22,r=.03;for(let[h,u,f,d]of[[0,n/2,e,r],[0,-n/2,e,r],[e/2,0,r,n],[-e/2,0,r,n]]){let g=Kt(new He(f,s,d),t);g.position.set(h,s/2,u),i.add(g)}let o=new Xn(e-.05,n-.05,20,14),a=o.attributes.position;for(let h=0;h<a.count;h++)a.setZ(h,.025*Math.sin(a.getX(h)*13)*Math.cos(a.getY(h)*11)+.03*(1-(a.getX(h)/.3)**2));o.rotateX(-Math.PI/2),o.computeVertexNormals();let l=Kt(o,be(16183784,{roughness:.95}));l.position.y=s-.05,i.add(l);let c=h0();return c.position.set(.05,s-.01,.02),c.rotation.set(.1,.4,0),i.add(c),i.userData.scoop=c,i}function h0(){let i=new Ee,t=Zd(),e=Kt(new gn(.075,18,10,0,Math.PI*2,Math.PI/2,Math.PI/2),be(14078667,{metalness:.9,roughness:.25,envMapIntensity:2,side:Ke}));e.position.y=.07,i.add(e);let n=Kt(new rs(.07,18).rotateX(-Math.PI/2),be(16183784,{roughness:.95}),!1);n.position.y=.065,i.add(n),i.userData.fill=n;let s=Kt(new He(.03,.012,.3),t);return s.position.set(0,.075,-.2),i.add(s),i}function Gh(){return Kt(new gn(.06,16,12).scale(1,1.3,1),be(15785152,{roughness:.6}))}function tf(){let i=new Ee,t=To(128,64,(n,s,r)=>{n.fillStyle="#a8763e",n.fillRect(0,0,s,r),n.strokeStyle="#6a4220",n.lineWidth=3;for(let o=0;o<16;o++)n.beginPath(),n.moveTo(o*8,0),n.lineTo(o*8+8,r),n.stroke(),n.beginPath(),n.moveTo(o*8+8,0),n.lineTo(o*8,r),n.stroke()},[4,1]),e=[new it(.001,0)];for(let n=0;n<=8;n++){let s=n/8;e.push(new it(.16+.1*s,.12*s))}return i.add(Kt(new oi(e,24).translate(0,hr,0),be(16777215,{map:t,side:Ke,roughness:.8}))),i}function ef(){let i=new Ee;for(let t of[-1,1]){let e=Kt(new sn(.006,.013,.9,8),gl());e.position.set(t*.02,.45,0),e.rotation.z=t*.03,i.add(e)}return i}function nf(){let i=new Ee,t=Kt(new He(.05,.02,.4),gl());t.position.set(0,.2,-.22),t.rotation.x=-.6,i.add(t);let e=Kt(new He(.16,.08,.04),be(6965802,{roughness:.9}));e.position.set(0,.04,0),i.add(e);let n=Kt(new He(.17,.04,.05),be(11569722,{metalness:.8,roughness:.3}));return n.position.set(0,.09,-.02),i.add(n),i}function xl(i){let t=new Ee;if(i==="sauce"){let e=[[.001,0],[.11,0],[.12,.02],[.12,.3],[.08,.38],[.04,.42],[.04,.48],[.001,.48]].map(r=>new it(r[0],r[1]));t.add(Kt(new oi(e,24),be(2757130,{roughness:.15})));let n=Kt(new sn(.123,.123,.16,24,1,!0),be(16777215,{map:zh("#f3e3c8","#b3261e","\u30BD\u30FC\u30B9"),roughness:.6}));n.position.y=.16,t.add(n);let s=Kt(new sn(.045,.045,.05,16),be(11740702,{roughness:.4}));s.position.y=.5,t.add(s)}else{let e=i==="hot"?15764026:16249052,n=[[.001,0],[.09,0],[.1,.03],[.1,.32],[.06,.4],[.03,.43],[.001,.43]].map(o=>new it(o[0],o[1]));t.add(Kt(new oi(n,24),be(e,{roughness:.3,transparent:!0,opacity:.96})));let s=Kt(new sn(.103,.103,.13,24,1,!0),be(16777215,{map:zh(i==="hot"?"#c0281c":"#e0322a","#fff6e0",i==="hot"?"\u8F9B\u30DE\u30E8":"\u30DE\u30E8"),roughness:.5}));s.position.y=.17,t.add(s);let r=Kt(new tr(.035,.12,12),be(i==="hot"?8002064:14692906,{roughness:.4}));r.position.y=.48,t.add(r)}return t}function zh(i,t,e){return To(256,96,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),n.fillStyle=t,n.font='bold 44px "Noto Sans CJK JP","Noto Sans JP",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(e,s/4,r/2),n.fillText(e,s*3/4,r/2)})}function sf(){let i=new Ee;i.add(Kt(new sn(.08,.08,.26,20).translate(0,.13,0),be(16777215,{map:zh("#2f6a2a","#f3e3c8","\u9752\u306E\u308A"),roughness:.5})));let t=Kt(new sn(.083,.083,.04,20),be(13683908,{metalness:.8,roughness:.3}));return t.position.y=.28,i.add(t),i}function rf(){let i=new Ee,t=new He(.3,.34,.1,4,4,2),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=e.getY(n);e.setZ(n,e.getZ(n)*(1-.5*Math.max(0,s/.17)))}return t.computeVertexNormals(),t.translate(0,.17,0),i.add(Kt(t,be(16777215,{map:zh("#f0e2c4","#8a3a1e","\u304B\u3064\u304A"),roughness:.4}))),i}function of(){let i=[];for(let a=0;a<=12;a++){let l=a/12;i.push(new it(.001+1.35*l,l<.75?.02:.02+.09*((l-.75)/.25)**2))}let t=To(512,512,(a,l,c)=>{a.fillStyle="#efe6d4",a.fillRect(0,0,l,c),a.strokeStyle="#2d4766",a.lineWidth=10,a.beginPath(),a.arc(l/2,c/2,l*.47,0,7),a.stroke(),a.lineWidth=3,a.beginPath(),a.arc(l/2,c/2,l*.43,0,7),a.stroke();for(let h=0;h<24;h++){let u=h/24*Math.PI*2;a.fillStyle="#2d4766",a.beginPath(),a.arc(l/2+Math.cos(u)*l*.45,c/2+Math.sin(u)*c*.45,5,0,7),a.fill()}}),e=new oi(i,48),n=e.attributes.uv,s=e.attributes.position;for(let a=0;a<s.count;a++)n.setXY(a,.5+s.getX(a)/2.8,.5+s.getZ(a)/2.8);let r=new Ee;r.add(Kt(e,be(16777215,{map:t,roughness:.25})));let o=Kt(new bi(1.35,.02,8,48),be(2967398,{roughness:.3}));return o.rotation.x=Math.PI/2,o.position.y=.11,r.add(o),r}var af=To(512,128,(i,t,e)=>{let n=[["#f2e1d2",12],["#cf6765",24],["#ecd6c4",8],["#bb4f50",28],["#efdccb",10],["#d0706e",22],["#f2e1d2",24]],s=0;for(let[r,o]of n)i.fillStyle=r,i.fillRect(0,s,t,o),s+=o;for(let r=0;r<260;r++)i.fillStyle=`rgba(255,255,255,${cr(.05,.18)})`,i.fillRect(ml()*t,ml()*e,cr(6,30),cr(1,3))});var cf=["16:00","18:50","21:40","00:30"],u0=cf.length-1,rS=[["misaki","\u4F50\u85E4 \u7F8E\u54B2"],["ren","\u9AD8\u6A4B \u84EE"],["hinata","\u5C0F\u6797 \u65E5\u5411"],["taizo","\u6E90 \u5927\u9020"],["nakamura","\u4E2D\u6751 \u8AB2\u9577"],["chiyo","\u5C71\u672C \u5343\u4EE3"],["soichiro","\u897F\u5712\u5BFA \u5B97\u4E00\u90CE"],["reiko","\u767D\u9CE5 \u9E97\u5B50"],["riko","\u6843\u4E95 \u8389\u5B50"],["emily","\u827E\u871C\u8389"],["kuroda","\u9ED1\u7530 \u93E1"],["sachiko","\u6D5C\u7530 \u5E78\u5B50"],["ryuji","\u9B3C\u585A \u9F8D\u4E8C"],["kazuo","\u68EE \u548C\u592B"]],oS=["cab","chz","mochi","corn","ika","tako","kim","mnt","oni","ten","ebi"],aS=["ebi","gin","oni","kim","mochi","ika","corn"],wo={kat:"\u67F4\u9B5A\u7247",nori:"\u6D77\u82D4\u7C89",tgin:"\u7D05\u8591\u7D72",mayo:"\u7F8E\u4E43\u6ECB"};function d0(i){let{el:t,ov:e,SV:n,save:s,imgs:r}=i,o=()=>Math.random(),a=N=>N[Math.floor(o()*N.length)],l={on:!1,i:0,total:0,order:null,last:null},c=(N,P)=>"../../img/"+r[N+"-"+P],h=N=>"\xA5"+Math.round(N).toLocaleString("en-US"),u=t("div","tkt",document.body);u.style.display="none";function f(N){let[P,z]=a(rS.filter(J=>!N||J[0]!==N)),q=o()<.35?"ebi":a(aS),V=a(oS.filter(J=>J!==q)),st=o()<.5?2:1,W=a(Object.keys(wo));return{who:P,name:z,want:V,n:st,no:q,top:W}}let d=N=>li[N.want]+(N.n>1?"\xD72":""),g=N=>N.no==="ebi"?"\u8766\u4EC1\uFF08\u904E\u654F\uFF09":li[N.no],_=N=>`\u300C\u6211\u8981${N.n>1?li[N.want]+"\u591A\u4E00\u9EDE\uFF08\u5169\u628A\uFF09":"\u52A0"+li[N.want]}\uFF0C\u4E0A\u9762\u653E${wo[N.top]}\uFF01<br>${N.no==="ebi"?"\u8766\u5B50\u6703\u904E\u654F\uFF0C\u5343\u842C\u4E0D\u8981\u653E\u5594":li[N.no]+"\u4E0D\u8981\u653E\u5594"}\uFF5E\u300D`;function p(){l.on=!0,l.i=0,l.total=0,l.last=null,m()}function m(){l.order=f(l.order&&l.order.who),u.style.display="none",i.backdrop();let N=l.order;e.className="ov on shop",e.innerHTML=`<img class="guest" src="${c(N.who,"ok")}" alt="">
      <div class="scard"><div class="who"><b>${N.name}</b><span>\u{1F553} ${cf[l.i]}\u30FB\u7B2C ${l.i+1} / ${u0} \u4F4D</span></div>
      ${y(N)}<div class="say">${_(N)}</div>
      <div class="tags"><i>${d(N)}</i><i>${wo[N.top]}</i><i class="no">\u2715 ${g(N)}</i></div>
      <div class="rb"><button data-a="scook" class="go">\u597D\uFF0C\u958B\u59CB\u505A \u2192</button><button data-a="sclose">\u6253\u70CA</button></div></div>`}function y(){return""}function E(){let N=l.order;u.innerHTML=`${d(N)}\u3000${wo[N.top]}\u3000<em>\u2715${li[N.no]}</em>`,u.style.display=""}function v(){i.start(),E(),R()}function R(){if(u.style.display==="none")return;let N=i.hud.getBoundingClientRect();u.style.visibility=N.height?"":"hidden",N.height&&(u.style.top=Math.round(N.bottom+6)+"px")}function w(N){let P=l.order,z=(N.mix[P.want]||0)>=P.n,q=P.top==="kat"?N.kat>0:P.top==="nori"?N.nori>=.05:P.top==="tgin"?N.tgin>0:N.mayoCov>.02,V=!!N.mix[P.no],st=(z?1:0)+(q?1:0),W=V?0:Math.round((8e3+N.score*150+st*3e3+(st===2?3e3:0))/100)*100,J=V?"angry":st===2&&N.score>=60?"happy":st>=1&&N.score>=40?"ok":"worry";return{gotWant:z,gotTop:q,bad:V,met:st,pay:W,mood:J,perfect:!V&&st===2&&N.score>=85}}function x(N,P){let z=l.order;return P.bad?z.no==="ebi"?"\u8766\u3001\u8766\u5B50\uFF01\uFF01\u81C9\u597D\u7662\uFF5E\u6211\u4E0D\u662F\u8AAA\u6703\u904E\u654F\u55CE\uFF01":`\u6211\u4E0D\u662F\u8AAA${li[z.no]}\u4E0D\u8981\u653E\u55CE\uFF01`:P.gotWant?P.gotTop?N.flip==="fly"?"\u6599\u662F\u5C0D\u7684\u2026\u53EF\u662F\u5B83\u525B\u525B\u662F\u4E0D\u662F\u98DB\u904E\uFF1F":N.b1>1.12?"\u6709\u7167\u6211\u8AAA\u7684\uFF0C\u5C31\u662F\u7126\u4E86\u4E00\u9EDE\u2026":N.b1<.28?"\u88E1\u9762\u9084\u662F\u7CCA\u7684\u8036\u2026":P.perfect?"\u592A\u5B8C\u7F8E\u4E86\uFF01\u6211\u8981\u62CD\u7167\uFF01":a(["\u5C31\u662F\u9019\u500B\u5473\u9053\uFF5E","\u7167\u6211\u8AAA\u7684\u505A\uFF0C\u8B9A\u5566\uFF01","\u597D\u5403\uFF01\u4E0B\u6B21\u9084\u8981\u4F86"]):`\u5C11\u4E86${wo[z.top]}\u5566\uFF0C\u4E0B\u6B21\u8A18\u5F97\u5594`:`\u54A6\uFF0C\u6211\u7684${li[z.want]}\u5462${z.n>1?"\u2026\u6211\u8AAA\u5169\u628A\u8036":""}\uFF1F`}function b(N){let P=l.order,z=w(N),q=i.photo();z.pay&&i.pay(z.pay),l.total+=z.pay,l.i++,l.last={r:N,j:z,o:P,photo:q,say:x(N,z)},u.style.display="none",D()}function D(){let{r:N,j:P,o:z,photo:q,say:V}=l.last,st=l.i>=u0,W=et=>et?"\u2705":"\u274C",J=et=>"\u2605".repeat(N.stars[et])+`<u>${"\u2605".repeat(5-N.stars[et])}</u>`;e.className="ov on shop",e.innerHTML=`<img class="guest" src="${c(z.who,P.mood)}" alt="">
      <div class="rcard scard res"><div class="who"><b>${z.name}</b><span>\u{1F553} ${cf[l.i]}</span></div>
      <div class="say">\u300C${V}\u300D</div>
      <div class="mid"><img src="${q}" alt=""><div class="chk">
        <div>${W(P.gotWant)} ${d(z)}</div><div>${W(P.gotTop)} ${wo[z.top]}</div><div>${W(!P.bad)} \u6C92\u653E${li[z.no]}</div>
        <div class="st">\u706B\u5019 ${J("cook")}</div><div class="st">\u91AC\u6C41 ${J("sauce")}</div><div class="st">\u5F62\u72C0 ${J("shape")}</div></div></div>
      <div class="pay">${P.pay?`\u9910\u8CBB\uFF0B\u5C0F\u8CBB <b>${h(P.pay)}</b>`:'<b class="zero">\u751F\u6C23\u8D70\u6389\u4E86\uFF0C\u6C92\u4ED8\u9322</b>'}<small>\u4ECA\u5929\u5171 ${h(l.total)}</small></div>
      <div class="rb">${st?'<button data-a="sclose" class="go">\u6253\u70CA</button>':'<button data-a="snext" class="go">\u4E0B\u4E00\u4F4D\u5BA2\u4EBA \u2192</button><button data-a="sclose">\u6253\u70CA</button>'}<button data-a="book">\u{1F4D6} \u5716\u9451</button></div></div>`}function I(){let N=l.i;u.style.display="none",i.backdrop(),e.className="ov on pz",e.innerHTML=`<div class="bk small"><h2>\u6253\u70CA\u4E86 \u{1F3EE}</h2><p>\u62DB\u5F85\u4E86 ${N} \u4F4D\u5BA2\u4EBA</p><p class="tot">\u6536\u5165 <b>${h(l.total)}</b></p>
      <div class="rb col"><button data-a="shop" class="go">\u518D\u958B\u4E00\u5929</button><button data-a="totitle">\u56DE\u6A19\u984C</button></div></div>`,l.on=!1}function F(){l.on=!1,u.style.display="none"}function B(N){if(N==="shop")p();else if(N==="scook")v();else if(N==="snext")m();else if(N==="sclose")I();else return!1;return!0}return{S:l,act:B,open:p,close:F,served:b,show:D,place:R}}var f0={"chiyo-angry":"chiyo-angry-3dc0fc89.webp","chiyo-happy":"chiyo-happy-27ed2bfa.webp","chiyo-ok":"chiyo-ok-744b7772.webp","chiyo-worry":"chiyo-worry-b8fd9314.webp","emily-angry":"emily-angry-616037b4.webp","emily-happy":"emily-happy-0048f599.webp","emily-ok":"emily-ok-441d24e2.webp","emily-worry":"emily-worry-8bf5466d.webp","hinata-angry":"hinata-angry-b495225b.webp","hinata-happy":"hinata-happy-d4b4a908.webp","hinata-ok":"hinata-ok-e91c51e4.webp","hinata-worry":"hinata-worry-543fdf20.webp","kazuo-angry":"kazuo-angry-543a02e4.webp","kazuo-happy":"kazuo-happy-100f6b1f.webp","kazuo-ok":"kazuo-ok-a360ba71.webp","kazuo-worry":"kazuo-worry-94c1af6b.webp","kuroda-angry":"kuroda-angry-5fa17840.webp","kuroda-happy":"kuroda-happy-f42a9ac7.webp","kuroda-ok":"kuroda-ok-1e1f2578.webp","kuroda-worry":"kuroda-worry-274d2565.webp","misaki-angry":"misaki-angry-2c0d6766.webp","misaki-happy":"misaki-happy-830abe1c.webp","misaki-ok":"misaki-ok-01a5650a.webp","misaki-worry":"misaki-worry-f0ba1313.webp","mob0-angry":"mob0-angry-d85c95fc.webp","mob0-happy":"mob0-happy-516c38cb.webp","mob0-ok":"mob0-ok-713ca63c.webp","mob0-worry":"mob0-worry-d015e4db.webp","mob1-angry":"mob1-angry-68e872d1.webp","mob1-happy":"mob1-happy-c663d58e.webp","mob1-ok":"mob1-ok-dde3ddc7.webp","mob1-worry":"mob1-worry-6ab0447a.webp","mob2-angry":"mob2-angry-43feeef2.webp","mob2-happy":"mob2-happy-f04b9d7f.webp","mob2-ok":"mob2-ok-7efdd98b.webp","mob2-worry":"mob2-worry-1b7aecc4.webp","mob3-angry":"mob3-angry-57fe2042.webp","mob3-happy":"mob3-happy-aeb5f711.webp","mob3-ok":"mob3-ok-6a50984c.webp","mob3-worry":"mob3-worry-07660d6c.webp","mob4-angry":"mob4-angry-e52fd4cb.webp","mob4-happy":"mob4-happy-c3e48cd2.webp","mob4-ok":"mob4-ok-3c2b92ce.webp","mob4-worry":"mob4-worry-95856736.webp","mob5-angry":"mob5-angry-408cd14d.webp","mob5-happy":"mob5-happy-66b5cc14.webp","mob5-ok":"mob5-ok-cf7e298d.webp","mob5-worry":"mob5-worry-9f577de7.webp","mob6-angry":"mob6-angry-8c554bb4.webp","mob6-happy":"mob6-happy-73d654b3.webp","mob6-ok":"mob6-ok-a803b736.webp","mob6-worry":"mob6-worry-25b0dbf2.webp","mob7-angry":"mob7-angry-cd048cdc.webp","mob7-happy":"mob7-happy-e669f769.webp","mob7-ok":"mob7-ok-c7d5210b.webp","mob7-worry":"mob7-worry-bfafa015.webp","nakamura-angry":"nakamura-angry-90802c8f.webp","nakamura-happy":"nakamura-happy-b2c2ffb1.webp","nakamura-ok":"nakamura-ok-a08bda4e.webp","nakamura-worry":"nakamura-worry-c572f60c.webp","reiko-angry":"reiko-angry-98326925.webp","reiko-happy":"reiko-happy-9466e1fc.webp","reiko-ok":"reiko-ok-4ea2861e.webp","reiko-worry":"reiko-worry-3937534a.webp","ren-angry":"ren-angry-48be0d9d.webp","ren-happy":"ren-happy-6c4bb03c.webp","ren-ok":"ren-ok-f5198ecd.webp","ren-worry":"ren-worry-d0976431.webp","riko-angry":"riko-angry-e8feb1c2.webp","riko-happy":"riko-happy-e1c14890.webp","riko-ok":"riko-ok-bfc37df1.webp","riko-worry":"riko-worry-96ecd1f1.webp","robot-happy":"robot-happy-58b53a20.webp","robot-ok":"robot-ok-19ad0c2e.webp","robot-worry":"robot-worry-526809b9.webp","ryuji-angry":"ryuji-angry-91dd5f90.webp","ryuji-happy":"ryuji-happy-5d8fc72f.webp","ryuji-ok":"ryuji-ok-6588a289.webp","ryuji-worry":"ryuji-worry-41a28133.webp","sachiko-angry":"sachiko-angry-1b0454f1.webp","sachiko-happy":"sachiko-happy-596ec0dc.webp","sachiko-ok":"sachiko-ok-7975b07d.webp","sachiko-worry":"sachiko-worry-b5d31f6a.webp","soichiro-angry":"soichiro-angry-24113124.webp","soichiro-happy":"soichiro-happy-5cefb3e0.webp","soichiro-ok":"soichiro-ok-52aa709f.webp","soichiro-worry":"soichiro-worry-008a99b9.webp","taizo-angry":"taizo-angry-00ebedb2.webp","taizo-happy":"taizo-happy-78da198b.webp","taizo-ok":"taizo-ok-d87371b7.webp","taizo-worry":"taizo-worry-10d538bf.webp"};var{rnd:At,rr:lt,std:Ve,mesh:Be,tex:Sr}=lf,nt=i=>i,A0=new URLSearchParams(location.search),lS=Math.min(8,Math.max(1,+A0.get("ts")||1)),br=A0.has("ingame"),Fn=i=>document.querySelector(i),Je=(i,t,e,n)=>{let s=document.createElement(i);return t&&(s.className=t),n!=null&&(s.innerHTML=n),e&&e.appendChild(s),s},ve=(i,t,e)=>Math.max(t,Math.min(e,i)),ye=(i,t,e)=>i+(t-i)*e,mr=(i,t,e)=>{let n=ve((e-i)/(t-i),0,1);return n*n*(3-2*n)},R0="izakaya-okf-v1",C0="izakaya-okf-thumbs",_r=(()=>{try{return br&&parent!==window&&parent.okfStore?parent.okfStore:null}catch{return null}})();function cS(){let i=null;try{let t=_r?_r.get():localStorage.getItem(R0);t&&(i=JSON.parse(t))}catch{}return i=i&&typeof i=="object"?i:{},i.n=i.n|0,i.best=i.best|0,i.e=i.e&&typeof i.e=="object"?i.e:{},i}var Qe=cS();function I0(){let i=JSON.stringify(Qe);try{_r?_r.put(i):localStorage.setItem(R0,i)}catch{}}function Pf(){try{return JSON.parse(localStorage.getItem(C0)||"{}")}catch{return{}}}function hS(i,t){try{let e=Pf();e[i]=t,localStorage.setItem(C0,JSON.stringify(e))}catch{}}var he=(()=>{let i=!0,t=1;try{let h=localStorage.getItem("izakaya-sfx");br?i=h==="1":i=localStorage.getItem("izakaya-okf-snd")!=="0";let u=localStorage.getItem("izakaya-sfxv");u!=null&&(t=ve(+u/100,0,1))}catch{}let e=null,n=null,s=null,r=null;function o(){if(e||!i)return;let h=window.AudioContext||window.webkitAudioContext;if(!h)return;try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}e=new h,n=e.createGain(),n.gain.value=.55*t,n.connect(e.destination);let u=e.sampleRate*2;r=e.createBuffer(1,u,e.sampleRate);let f=r.getChannelData(0);for(let p=0;p<u;p++)f[p]=(Math.random()*2-1)*(Math.random()<.004?3:.6);let d=e.createBufferSource();d.buffer=r,d.loop=!0;let g=e.createBiquadFilter();g.type="highpass",g.frequency.value=2500;let _=e.createBiquadFilter();_.type="peaking",_.frequency.value=6e3,_.gain.value=6,s=e.createGain(),s.gain.value=0,d.connect(g),g.connect(_),_.connect(s),s.connect(n),d.start()}function a(){i&&(o(),e&&e.state!=="running"&&e.resume())}["pointerdown","pointerup","touchend"].forEach(h=>addEventListener(h,a,{passive:!0,capture:!0}));function l(h,u,f,d,g="bandpass"){if(!e)return;let _=e.currentTime,p=e.createBufferSource();p.buffer=r;let m=e.createBiquadFilter();m.type=g,m.frequency.value=h,m.Q.value=u;let y=e.createGain();return y.gain.setValueAtTime(d,_),y.gain.exponentialRampToValueAtTime(.001,_+f),p.connect(m),m.connect(y),y.connect(n),p.start(_,Math.random()),p.stop(_+f+.05),m}function c(h,u,f,d="sine",g){if(!e)return;let _=e.currentTime,p=e.createOscillator(),m=e.createGain();p.type=d,p.frequency.setValueAtTime(h,_),g&&p.frequency.exponentialRampToValueAtTime(g,_+u),m.gain.setValueAtTime(1e-4,_),m.gain.exponentialRampToValueAtTime(f,_+.01),m.gain.exponentialRampToValueAtTime(1e-4,_+u),p.connect(m),m.connect(n),p.start(_),p.stop(_+u+.05)}return{get on(){return i},toggle(){i=!i;try{br?localStorage.setItem("izakaya-sfx",i?"1":"0"):localStorage.setItem("izakaya-okf-snd",i?"1":"0")}catch{}return i?a():e&&e.suspend(),i},sizzle(h){s&&s.gain.setTargetAtTime(ve(h,0,1)*.5,e.currentTime,.15)},pop(){c(700+Math.random()*300,.08,.25,"triangle",300)},tap(){c(520,.06,.18,"triangle",380)},plop(){c(220,.14,.35,"sine",90),l(900,1,.12,.2)},pour(){l(1400,.7,.25,.25)},hiss(){l(5e3,.5,.7,.55,"highpass")},whoosh(){if(!e)return;let h=l(400,2,.5,.45);h&&h.frequency.exponentialRampToValueAtTime(2400,e.currentTime+.45)},thud(){c(120,.25,.7,"sine",50),l(5e3,.5,.9,.6,"highpass")},crack(){l(2500,3,.07,.5),setTimeout(()=>l(1800,3,.05,.35),60)},shake(){l(3500,1,.09,.2)},ding(){c(1046,.9,.3),setTimeout(()=>c(1568,1.1,.25),120)},fanfare(){[523,659,784,1046].forEach((h,u)=>setTimeout(()=>c(h,.5,.25,"triangle"),u*110))}}})(),Yo=Fn("#cv"),cn=new Fh({canvas:Yo,antialias:!0}),P0=i=>{try{return localStorage.getItem(i)}catch{return null}},p0=(i,t)=>{try{localStorage.setItem(i,t)}catch{}},Do=P0("izakaya-okf-hq")!=="0",gr=P0("izakaya-okf-perf")==="1",bf=Math.min(window.devicePixelRatio||1,Do?2:1.5);cn.setPixelRatio(bf);cn.outputColorSpace=fn;cn.shadowMap.enabled=!0;cn.shadowMap.type=Xc;cn.toneMapping=il;cn.toneMappingExposure=1.1;var Dt=new ro;Dt.background=new qt(1904651);var Tn=new Dn(40,2,.1,60),Oo=1,cs=1;function Lf(){Oo=innerWidth,cs=innerHeight,cn.setSize(Oo,cs,!1),Tn.aspect=Oo/cs,Tn.updateProjectionMatrix()}addEventListener("resize",Lf);Lf();{let i=new ro;i.background=new qt(2759188);let t=(n,s,r,o,a,l,c)=>{let h=new mn(new Xn(r,o),new is({color:new qt(n).multiplyScalar(s),side:Ke,toneMapped:!1}));h.position.set(a,l,c),h.lookAt(0,0,0),i.add(h)};t(16765600,5,3,3,-4,5,2),t(16771280,2.2,6,2,2,4,6),t(9677823,1.6,3,4,6,2,-4),t(6961698,1,14,14,0,-6,0);let e=new bo(cn);Dt.environment=e.fromScene(i,.04).texture,e.dispose(),Dt.environmentIntensity=.55}Dt.add(new Ka(16767416,2890266,.55));var Cr=new go(16768180,.7);Cr.position.set(-3,9,5);Cr.castShadow=!0;Cr.shadow.mapSize.set(1024,1024);Object.assign(Cr.shadow.camera,{left:-4.5,right:4.5,top:4,bottom:-4,near:1,far:25});Cr.shadow.bias=-5e-4;Cr.shadow.normalBias=.02;Dt.add(Cr);var L0=new go(9414911,.4);L0.position.set(5,4,-3);Dt.add(L0);var $h=new mo(16760954,30,14,.8,1,1.4);$h.position.set(.4,5.4,2.2);$h.target.position.set(-.2,0,.2);Dt.add($h,$h.target);var $o=new mo(16758896,16,12,.75,.9,1.5);$o.position.set(-1.2,4.6,5);$o.target.position.set(0,0,2.1);Dt.add($o,$o.target);var Yt=.14,uS=Sr(1024,256,(i,t,e)=>{i.fillStyle="#3e2417",i.fillRect(0,0,t,e);for(let n=0;n<160;n++){i.strokeStyle=At()<.5?"#160a05":"#5a3420",i.globalAlpha=.12+At()*.25,i.lineWidth=1+At()*3,i.beginPath();let s=At()*e;i.moveTo(0,s);for(let r=0;r<=12;r++)i.lineTo(r*t/12,s+Math.sin(r*.8+n)*5);i.stroke()}},[2,3]),D0=Be(new He(12,.3,7),Ve(16777215,{map:uS,roughness:.62}),!1,!0);D0.position.set(0,-.15,1);Dt.add(D0);{let i=Be(new Xn(16,6),Ve(2758414,{roughness:.95}),!1,!1);i.position.set(0,2.5,-2.6),Dt.add(i);let t=Sr(512,256,(s,r,o)=>{s.fillStyle="#5a1a14",s.fillRect(0,0,r,o),s.fillStyle="#3a0e0a";for(let a=1;a<4;a++)s.fillRect(a*r/4-3,30,6,o);s.fillStyle="#f3e3c8",s.font='bold 96px "Noto Serif CJK JP","Noto Serif CJK TC",serif',s.textAlign="center",s.textBaseline="middle",s.fillText("\u304A\u597D\u307F\u713C",r/2,o/2+10)}),e=Be(new Xn(4.4,1.4),Ve(16777215,{map:t,roughness:.9}),!1,!1);e.position.set(0,3.1,-2.55),Dt.add(e);let n=Sr(64,128,(s,r,o)=>{let a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,"#ffb066"),a.addColorStop(.5,"#ff8a3a"),a.addColorStop(1,"#c4401a"),s.fillStyle=a,s.fillRect(0,0,r,o),s.fillStyle="rgba(80,20,10,.5)";for(let l=1;l<7;l++)s.fillRect(0,l*o/7,r,2)});for(let s of[-1,1]){let r=Be(new gn(.32,20,14).scale(1,1.3,1),new nr({map:n,emissive:16742960,emissiveMap:n,emissiveIntensity:1.6,roughness:.8}),!1,!1);r.position.set(s*3.4,3,-2.3),Dt.add(r)}}var dS=Sr(1024,512,(i,t,e)=>{i.fillStyle="#3a3835",i.fillRect(0,0,t,e);for(let n=0;n<2200;n++){i.strokeStyle=At()<.5?"rgba(90,88,84,.18)":"rgba(10,10,10,.25)",i.lineWidth=At()*1.5;let s=At()*e,r=At()*t;i.beginPath(),i.moveTo(r,s),i.lineTo(r+lt(30,160),s+lt(-2,2)),i.stroke()}for(let n=0;n<60;n++){let s=i.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,"rgba(70,40,18,.35)"),s.addColorStop(1,"rgba(70,40,18,0)"),i.save(),i.translate(At()*t,At()*e),i.scale(lt(20,70),lt(14,40)),i.fillStyle=s,i.beginPath(),i.arc(0,0,1,0,7),i.fill(),i.restore()}}),N0=Be(new He(4.8,.14,2.5),Ve(16777215,{map:dS,metalness:.7,roughness:.45,envMapIntensity:1.6}),!1,!0);N0.position.set(0,.07,-.1);Dt.add(N0);{let i=Be(new He(5,.1,2.7),Ve(1315088,{metalness:.4,roughness:.6}),!1,!0);i.position.set(0,-.02,-.1),Dt.add(i);let t=Ve(12170154,{metalness:1,roughness:.28}),e=Be(new He(4.8,.05,.16),t,!1,!0);e.position.set(0,.06,1.23),Dt.add(e);let n=Be(new He(4.8,.09,.03),t);n.position.set(0,.085,1.32),Dt.add(n);let s=Be(new He(4.8,.22,.05),t);s.position.set(0,.18,-1.37),Dt.add(s)}var Zh=[-2.3,2.3],Jh=[-1.25,1.1],Wh=[];function jn(i,t,e){let n={t:0,d:i,fn:t,done:e};return Wh.push(n),n}var ps=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2;function Mn(i,t,e=.55,n=.5,s,r){let o=i.position.clone(),a=i.rotation.clone();return jn(e,l=>{let c=ps(l);i.position.lerpVectors(o,t,c),i.position.y+=Math.sin(Math.PI*c)*n,r&&(i.rotation.x=ye(a.x,r.x,c),i.rotation.y=ye(a.y,r.y,c),i.rotation.z=ye(a.z,r.z,c))},s)}var hf=new A;function Ue(i){return hf.copy(i).project(Tn),[(hf.x+1)/2*Oo,(1-hf.y)/2*cs]}var cu=new el,m0=new it;function Df(i,t){m0.set(i/Oo*2-1,-(t/cs)*2+1),cu.setFromCamera(m0,Tn)}function Kn(i,t,e){Df(i,t);let n=new ni(new A(0,1,0),-e),s=new A;return cu.ray.intersectPlane(n,s)?s:null}function U0(i,t,e){return Df(i,t),cu.intersectObjects(e,!0)[0]||null}function F0(i){for(;i;){if(i.userData&&i.userData.pick)return i.userData.pick;i=i.parent}return null}var Kh={title:[[.2,2.5,3.6],[.55,.05,-.05]],batter:[[-1.45,3.1,4.75],[-1.45,.05,2.15]],mix:[[.62,3.3,4.65],[.62,0,1.98]],tep:[[0,3.75,3.55],[0,-.15,.3]],plate:[[.75,2.75,4.75],[.75,.05,2.15]]},Ai={p:new A(...Kh.title[0]),t:new A(...Kh.title[1])},Hi={p:Ai.p.clone(),t:Ai.t.clone()},Co=0,Er=0,Ao={p:new A,d:3,t:0};function El(i,t,e){Hi.t.copy(i);let n=(e||new A(0,3.9,3.25)).clone().normalize().multiplyScalar(t);Hi.p.copy(i).add(n)}function jo(i,t){Hi.p.set(...Kh[i][0]),Hi.t.set(...Kh[i][1]),t&&(Ai.p.copy(Hi.p),Ai.t.copy(Hi.t))}var uf=new A,df=new A,_l=new A,fS=new A(0,1,0);function pS(i){Ao.t>0&&!Tt&&(Ao.t-=i),Ao.t>0?(df.copy(Ao.p),uf.copy(Hi.p).sub(Hi.t).normalize().multiplyScalar(Ao.d).add(Ao.p)):(df.copy(Hi.t),uf.copy(Hi.p));let t=1-Math.exp(-i*3.2);Ai.p.lerp(uf,t),Ai.t.lerp(df,t);let e=Oo/cs,n=e<1.7?(1.7-e)*1.1:0;Tn.position.copy(Ai.p),_l.copy(Tn.position).sub(Ai.t).normalize(),Tn.position.addScaledVector(_l,n),Er&&(_l.copy(Tn.position).sub(Ai.t),_l.applyAxisAngle(fS,Math.sin(Er)*.22),Tn.position.copy(Ai.t).add(_l)),Co>0&&(Tn.position.x+=(Math.random()-.5)*Co*.08,Tn.position.y+=(Math.random()-.5)*Co*.08,Co=Math.max(0,Co-i*3)),Tn.lookAt(Ai.t)}var Nf=[];function Xi(i,t){return i.userData.pick=t,Nf.push(i),i}var mS=new is({visible:!1});function Ws(i,t,e,n=0){let s=new mn(new sn(t,t,e,12),mS);return s.position.y=n+e/2,i.add(s),i}var oe=new A(-1,0,2.15),me=1.4,Ie=Kd();Ie.scale.setScalar(me);Ie.position.copy(oe);Dt.add(Xi(Ws(Ie,.55,.4),"bowl"));var Xh=Ve(14206106,{roughness:.25,transparent:!0,opacity:.95}),Bo=Be(new rs(1,40).rotateX(-Math.PI/2),Xh,!1,!0);Bo.visible=!1;Ie.add(Bo);var Tl=Be(mi(new gn(.2,20,12,0,Math.PI*2,0,Math.PI/2),.08,1),Ve(16183784,{roughness:.95}));Tl.visible=!1;Ie.add(Tl);var O0=[];for(let i=0;i<3;i++){let t=new Ee,e=Be(new rs(.1,20).rotateX(-Math.PI/2),Ve(15986658,{roughness:.15,transparent:!0,opacity:.75}),!1),n=Be(new gn(.045,16,10).scale(1,.55,1),Ve(15901982,{roughness:.15}));t.add(e,n),t.visible=!1,Ie.add(t),O0.push(t)}var zo=new Hn(mi(new gn(.022,8,6),.2,2),Ve(16315626,{roughness:.9}),40);zo.count=0;zo.frustumCulled=!1;Ie.add(zo);var Gi=ef();Gi.visible=!1;Dt.add(Gi);var Jn=jd();Jn.position.set(-2.45,0,1.95);Jn.rotation.y=.25;Dt.add(Xi(Ws(Jn,.38,.3),"flour"));var ko=new A(-2.05,0,2.95),ln=Qd();ln.position.copy(ko);ln.rotation.y=.5;Dt.add(Xi(Ws(ln,.27,.45),"pitcher"));var Xs=tf();Xs.position.set(-2.85,0,2.75);Dt.add(Xi(Ws(Xs,.3,.25),"egg"));var ta=[];for(let i=0;i<3;i++){let t=Gh();t.position.set(-2.85+(i-1)*.1,.1,2.75+i%2*.06),t.rotation.z=.5*(i-1),Dt.add(t),ta.push(t)}var No=Be(new sn(.018,.012,1,8,1,!0).translate(0,-.5,0),Ve(13213786,{roughness:.1,transparent:!0,opacity:.85}),!1,!1);No.visible=!1;Dt.add(No);var gS=Sr(512,128,(i,t,e)=>{i.fillStyle="#8a5a34",i.fillRect(0,0,t,e);for(let n=0;n<70;n++){i.strokeStyle=`rgba(60,30,12,${lt(.1,.3)})`,i.lineWidth=lt(1,3),i.beginPath();let s=At()*e;i.moveTo(0,s);for(let r=0;r<=8;r++)i.lineTo(r*t/8,s+Math.sin(r+n)*3);i.stroke()}}),Ir=new Ee;Dt.add(Ir);{let i=Be(new He(3.3,.06,1.3),Ve(16777215,{map:gS,roughness:.6}));i.position.set(1.5,.03,2.15),Ir.add(i)}var Hs={},Tr=Yd();pi.forEach(i=>{Hs[i.k]=qd(i.k)});var Uo={};pi.forEach((i,t)=>{let e=.2+t%6*.52,n=t<6?1.82:2.48,s=Hh(t,.22);s.position.set(e,.06,n),Ir.add(Xi(Ws(s,.24,.2),"mix:"+i.k)),Uo[i.k]=s.position;let r=i.k==="cab"?60:i.k==="oni"?50:i.k==="corn"?45:i.k==="ten"?40:i.k==="chz"?34:i.k==="gin"?30:i.k==="kim"?14:i.k==="mochi"?12:9,o=new Hn(Hs[i.k],Tr,r);o.castShadow=!0;let a=new ke,l=new qt;for(let c=0;c<r;c++){let h=At()*7,u=Math.sqrt(At())*.14,f=.06*(1-u/.16)*Math.sqrt(At());a.position.set(Math.cos(h)*u,.04+f,Math.sin(h)*u),a.rotation.set(lt(-.5,.5),At()*6,lt(-.5,.5)),a.scale.setScalar(i.k==="ebi"||i.k==="ika"||i.k==="tako"?1.05:1),a.updateMatrix(),o.setMatrixAt(c,a.matrix),l.setHSL(0,0,lt(.88,1)),o.setColorAt(c,l)}s.add(o)});var Zo=3,wl={};pi.forEach(i=>{let t=new Hn(Hs[i.k],Tr,i.hand*Zo);t.count=0,t.frustumCulled=!1,t.castShadow=!0,Ie.add(t),wl[i.k]={im:t,list:[]}});var Un=new Ee;Un.position.set(.75,0,1.68);Dt.add(Un);Un.add(Kt(new sn(.5,.44,.04,36).translate(0,.02,0),Ve(15327696,{roughness:.3})));Xi(Ws(Un,.5,.2),"pork");var Uf=Ve(16777215,{map:af,roughness:.45,side:Ke}),Jo=Uf.clone();Jo.onBeforeCompile=i=>{i.uniforms.paintMap={value:Lr},i.vertexShader=`varying vec2 vPaintUv;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPaintUv = vec2((position.x - (${yn.toFixed(5)})) / ${Pr.toFixed(5)}, 1.0 - (position.z - (${vn.toFixed(5)})) / ${na.toFixed(5)});`),i.fragmentShader=`uniform sampler2D paintMap;
varying vec2 vPaintUv;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec4 pnt = texture2D(paintMap, vPaintUv);
diffuseColor.rgb = mix(diffuseColor.rgb, pnt.rgb, pnt.a);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.16, pnt.a);`)};function hu(i,t,e){let n=new Xn(i,t,30,5);n.rotateX(-Math.PI/2);let s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getZ(r);s.setY(r,e(o,a)+.012*Math.sin(o*16)+.004*Math.sin(a*40))}return n.computeVertexNormals(),n}var Bi=[];for(let i=0;i<8;i++){let t=Be(hu(.78,.2,e=>.02*Math.cos(e*4)),Uf);t.position.set(lt(-.05,.05),.05+i*.016,(i%4-1.5)*.12),t.rotation.y=lt(-.15,.15),Un.add(Xi(t,"pork")),Bi.push(t)}var Al=new A(-.95,0,1.7),hi=Jd();hi.position.copy(Al);hi.scale.setScalar(.42);Dt.add(Xi(Ws(hi,1.3,.5),"lid"));var Ll=[new A(2.75,.002,-.45),new A(2.95,.01,-.1)],_i=[kh(),kh()];_i.forEach((i,t)=>{i.position.copy(Ll[t]),i.rotation.set(0,Math.PI+.12*(t?1:-1),0),Dt.add(i)});var Qn={};function ea(i,t,e,n){Ws(t,.27,.55),t.position.set(e,0,n),t.userData.home=t.position.clone(),t.visible=!1,Dt.add(Xi(t,"tool:"+i)),Qn[i]=t}{let i=new Ee,t=xl("sauce");t.position.set(.12,0,0),i.add(t);let e=nf();e.position.set(-.14,0,.05),e.rotation.y=.3,i.add(e),i.userData.brush=e,ea("sauce",i,-.85,1.5)}ea("mayo",xl("mayo"),-.05,1.5);ea("hot",xl("hot"),.6,1.5);ea("nori",sf(),-.85,1.5);ea("kat",rf(),-.1,1.5);{let i=Hh(1,.2),t=new Hn(Hs.gin,Tr,24),e=new ke;for(let n=0;n<24;n++){let s=At()*7,r=Math.sqrt(At())*.12;e.position.set(Math.cos(s)*r,.05+At()*.04,Math.sin(s)*r),e.rotation.set(lt(-.4,.4),At()*6,0),e.scale.setScalar(1.2),e.updateMatrix(),t.setMatrixAt(n,e.matrix)}i.add(t),ea("tgin",i,.6,1.5)}var yr=of();yr.position.set(0,0,2.2);yr.visible=!1;Dt.add(yr);var yn=-2.32,vn=-1.28,Pr=4.64,na=2.36,Ht=117,Ge=60,wn=Pr/(Ht-1),An=na/(Ge-1),Sn=Ht*Ge,Ae=new Float32Array(Sn),ci=new Float32Array(Sn),xi=new Float32Array(Sn),Vi=new Float32Array(Sn),Qh=new Float32Array(Sn);for(let i=0;i<Sn;i++)Qh[i]=At();var Fo={sauce:new Uint8Array(Sn),mayo:new Uint8Array(Sn)},Ye=.085,dr=0,ge=new Ee,je=new Ee;ge.add(je);Dt.add(ge);ge.position.set(0,Yt,0);function B0(i){let t=new qe,e=new Float32Array(Sn*3),n=new Float32Array(Sn*2),s=new Float32Array(Sn*4),r=[];for(let o=0;o<Ge;o++)for(let a=0;a<Ht;a++){let l=a+o*Ht;e[l*3]=yn+a*wn,e[l*3+2]=vn+o*An,n[l*2]=a/(Ht-1),n[l*2+1]=1-o/(Ge-1),s[l*4]=s[l*4+1]=s[l*4+2]=1}for(let o=0;o<Ge-1;o++)for(let a=0;a<Ht-1;a++){let l=a+o*Ht,c=l+1,h=l+Ht,u=h+1;i?r.push(l,c,h,c,u,h):r.push(l,h,c,c,h,u)}return t.setAttribute("position",new rn(e,3)),t.setAttribute("uv",new rn(n,2)),t.setAttribute("color",new rn(s,4)),t.setIndex(r),t}var Io=null,Po=null;function Ff(){let i=e=>!!ds[e],t=e=>Sr(1024,520,(n,s,r)=>{n.fillStyle=e?"#e4c48a":"#f6e6c2",n.fillRect(0,0,s,r);for(let l=0;l<500;l++)n.fillStyle=e?`rgba(${At()<.5?"255,240,200":"222,190,130"},${lt(.1,.25)})`:`rgba(${At()<.5?"255,245,215":"200,150,90"},${lt(.12,.3)})`,n.beginPath(),n.arc(At()*s,At()*r,lt(4,22),0,7),n.fill();if(!e)for(let l=0;l<260;l++){n.strokeStyle=`rgba(150,90,40,${lt(.15,.4)})`,n.lineWidth=lt(1,3),n.beginPath();let c=At()*s,h=At()*r;n.moveTo(c,h);for(let u=0;u<4;u++)n.lineTo(c+lt(-14,14),h+lt(-14,14));n.stroke()}let o=i("cab")?900*Math.min(1.6,ds.cab):60;for(let l=0;l<o;l++){let c=At()*s,h=At()*r;n.strokeStyle=e?At()<.6?`rgba(178,212,110,${lt(.7,.95)})`:`rgba(236,240,196,${lt(.7,.95)})`:`rgba(${At()<.5?"170,150,70":"120,80,30"},${lt(.35,.7)})`,n.lineWidth=lt(2.5,5),n.lineCap="round",n.beginPath(),n.moveTo(c,h);let u=At()*7,f=lt(14,40);n.quadraticCurveTo(c+Math.cos(u+.6)*f*.6,h+Math.sin(u+.6)*f*.6,c+Math.cos(u)*f,h+Math.sin(u)*f),n.stroke()}let a=(l,c,h,u)=>{for(let f=0;f<l;f++)n.fillStyle=c[f%c.length],n.beginPath(),n.ellipse(At()*s,At()*r,lt(h,u),lt(h,u)*.6,At()*3,0,7),n.fill()};i("ten")&&a(220,e?["#e8c27a","#d9a85a"]:["#c88a3a","#9a6224"],3,7),i("gin")&&a(70,e?["#d9324a"]:["#9a1f2c"],2,5),i("oni")&&a(110,e?["#5fae3e","#8cc860"]:["#3d6a22","#5c7a2c"],2,4),i("kim")&&a(40,e?["#c8432b"]:["#8a2a18"],4,8),i("chz")&&a(60,e?["#f5d061"]:["#d6902a"],4,9),i("corn")&&a(40,e?["#f2c230"]:["#c88a1a"],3,5)});Io&&Io.dispose(),Po&&Po.dispose(),Io=t(!0),Po=t(!1),Gs.map=Io,Rl.map=Po,Gs.needsUpdate=Rl.needsUpdate=!0,Of=JSON.stringify(ds);try{cn.initTexture(Io),cn.initTexture(Po)}catch{}}var Of="",Ef=0;function g0(){clearTimeout(Ef),Ef=setTimeout(()=>{T.step==="mix"&&!Tt&&Of!==JSON.stringify(ds)&&Ff()},700)}var z0=(()=>{let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d");t.fillStyle="#808080",t.fillRect(0,0,512,512);for(let n=0;n<160;n++)t.fillStyle=`rgba(${At()<.5?"40,40,40":"210,210,210"},.35)`,t.beginPath(),t.arc(At()*512,At()*512,lt(5,18),0,7),t.fill();for(let n=0;n<1200;n++){t.strokeStyle=At()<.5?"#c8c8c8":"#3a3a3a",t.lineWidth=lt(1.5,3),t.beginPath();let s=At()*512,r=At()*512,o=At()*7,a=lt(8,22);t.moveTo(s,r),t.lineTo(s+Math.cos(o)*a,r+Math.sin(o)*a),t.stroke()}let e=new As(i);return e.wrapS=e.wrapT=Es,e.repeat.set(1.6,1.2),e})(),Gs=Ve(15918800,{vertexColors:!0,alphaTest:.5,bumpMap:z0,bumpScale:2.4,roughness:.85}),Rl=Ve(16777215,{vertexColors:!0,alphaTest:.5,bumpMap:z0,bumpScale:2.4,roughness:.7}),Wn=document.createElement("canvas");Wn.width=1280;Wn.height=652;var ae=Wn.getContext("2d"),Lr=new As(Wn);Lr.colorSpace=fn;Rl.onBeforeCompile=i=>{i.uniforms.paintMap={value:Lr},i.fragmentShader=`uniform sampler2D paintMap;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec4 pnt = texture2D(paintMap, vMapUv);
diffuseColor.rgb = mix(diffuseColor.rgb, pnt.rgb, pnt.a);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.16, pnt.a);`)};Gs.onBeforeCompile=Rl.onBeforeCompile;var Lo=B0(!1),fr=B0(!0),Bf=Be(Lo,Gs),zf=Be(fr,Rl,!0,!1);Bf.frustumCulled=zf.frustumCulled=!1;je.add(Bf,zf);je.visible=!1;var xS=(i,t)=>{let e=Math.round((i-yn)/wn),n=Math.round((t-vn)/An);return e<0||n<0||e>=Ht||n>=Ge?-1:e+n*Ht};function Dl(i,t){let e=(i-yn)/wn,n=(t-vn)/An,s=Math.floor(e),r=Math.floor(n);if(s<0||r<0||s>=Ht-1||r>=Ge-1)return 0;let o=e-s,a=n-r,l=s+r*Ht;return ye(ye(Ae[l],Ae[l+1],o),ye(Ae[l+Ht],Ae[l+Ht+1],o),a)}var _S=(i,t)=>Dl(i,t)>Ye*.32,yl=[[0,1,.97,.9],[.3,1,.9,.68],[.55,.95,.72,.42],[.8,.82,.52,.25],[1,.55,.3,.12],[1.25,.2,.1,.05]];function ff(i,t){i=Math.max(0,i);for(let e=1;e<yl.length;e++)if(i<=yl[e][0]||e===yl.length-1){let n=yl[e-1],s=yl[e],r=ve((i-n[0])/(s[0]-n[0]),0,1);return t[0]=ye(n[1],s[1],r),t[1]=ye(n[2],s[2],r),t[2]=ye(n[3],s[3],r),t}return t}var gi=[0,0,0],Bs=1,ki=new Float32Array(Sn),Vh=new Float32Array(Sn);function k0(i){return Math.pow(mr(0,Ye*.9,i),.6)*Math.max(i,Ye*.9)}function yS(i,t){let e=(i-yn)/wn,n=(t-vn)/An,s=Math.floor(e),r=Math.floor(n);if(s<0||r<0||s>=Ht-1||r>=Ge-1)return 0;let o=e-s,a=n-r,l=s+r*Ht;return ye(ye(ki[l],ki[l+1],o),ye(ki[l+Ht],ki[l+Ht+1],o),a)}var Ko=(i,t)=>k0(yS(i,t))*Bs;function vS(){ki.set(Ae);for(let i=0;i<2;i++){for(let t=0;t<Ge;t++)for(let e=1;e<Ht-1;e++){let n=e+t*Ht;Vh[n]=(ki[n-1]+ki[n]*2+ki[n+1])*.25}for(let t=1;t<Ge-1;t++)for(let e=0;e<Ht;e++){let n=e+t*Ht;ki[n]=(Vh[n-Ht]+Vh[n]*2+Vh[n+Ht])*.25}}}function wr(i){let t=i==="color";t||vS();let e=Lo.attributes.position.array,n=fr.attributes.position.array,s=Lo.attributes.color.array,r=fr.attributes.color.array,o=Ye*.01,a=Ye*.04;for(let l=0;l<Sn;l++){let c=ki[l],h=mr(o,a,c),u=k0(c)*Bs,f=.02*(1-mr(Ye*.04,Ye*.25,c));t||(e[l*3+1]=u+.003-f,n[l*3+1]=-u*.9-.003+f);let d=1-mr(Ye*.35,Ye*1.05,c),g=xi[l]*(.82+.4*d+.22*(Qh[l]-.5));ff(g*d*.95,gi);let _=d*mr(.1,.5,xi[l]);s[l*4]=ye(1,gi[0],_),s[l*4+1]=ye(1,gi[1],_),s[l*4+2]=ye(1,gi[2],_),s[l*4+3]=h,T.topCooked&&(ff(Vi[l]*(.82+.4*d+.22*(Qh[l]-.5)),gi),s[l*4]=gi[0],s[l*4+1]=gi[1],s[l*4+2]=gi[2]),ff(g,gi),r[l*4]=gi[0],r[l*4+1]=gi[1],r[l*4+2]=gi[2],r[l*4+3]=h}Lo.attributes.color.needsUpdate=fr.attributes.color.needsUpdate=!0,!t&&(Lo.attributes.position.needsUpdate=fr.attributes.position.needsUpdate=!0,i!==!1&&(Lo.computeVertexNormals(),fr.computeVertexNormals()))}function MS(i,t){for(let e=0;e<i;e++){ci.set(Ae);for(let n=0;n<Ge;n++)for(let s=0;s<Ht;s++){let r=s+n*Ht,o=Math.max(0,Ae[r]-Ye);if(o<=0)continue;let a=o*t;s>0&&(ci[r-1]+=a,ci[r]-=a),s<Ht-1&&(ci[r+1]+=a,ci[r]-=a),n>0&&(ci[r-Ht]+=a,ci[r]-=a),n<Ge-1&&(ci[r+Ht]+=a,ci[r]-=a)}Ae.set(ci)}hs()}function SS(){let t=Ye*.3,e=0,n=0,s=0,r=0;for(let l=0;l<Ge;l++)for(let c=0;c<Ht;c++)Ae[c+l*Ht]<=t||(c<3&&(e=1),c>=Ht-3&&(n=1),l<3&&(s=1),l>=Ge-3&&(r=1));let o=e&&!n?1:n&&!e?-1:0,a=s&&!r?1:r&&!s?-1:0;if(!(!o&&!a)){ci.fill(0);for(let l=0;l<Ge;l++)for(let c=0;c<Ht;c++){let h=ve(c+o,0,Ht-1),u=ve(l+a,0,Ge-1);ci[h+u*Ht]+=Ae[c+l*Ht]}Ae.set(ci),hs();for(let l in Rn)Rn[l].list.forEach(c=>{c.x+=o*wn,c.z+=a*An})}}function bS(i,t,e,n){i=ve(i,yn+n*2.5,yn+Pr-n*2.5),t=ve(t,vn+n*2.5,vn+na-n*2.5);let s=Math.floor((i-n*2-yn)/wn),r=Math.ceil((i+n*2-yn)/wn),o=Math.floor((t-n*2-vn)/An),a=Math.ceil((t+n*2-vn)/An),l=0,c=[];for(let h=Math.max(1,o);h<=Math.min(Ge-2,a);h++)for(let u=Math.max(1,s);u<=Math.min(Ht-2,r);u++){let f=yn+u*wn-i,d=vn+h*An-t,g=Math.exp(-(f*f+d*d)/(n*n));g>.01&&(c.push(u+h*Ht,g),l+=g)}if(l){for(let h=0;h<c.length;h+=2)Ae[c[h]]+=e*c[h+1]/l/(wn*An);hs()}}var Tf=0,x0=-1,pf=null,hs=()=>{Tf++};function De(){if(x0===Tf&&pf)return pf;let i=0,t=0,e=0,n=0,s=0;for(let r=0;r<Ge;r++)for(let o=0;o<Ht;o++){let a=o+r*Ht,l=Ae[a];s+=l,l>Ye*.3&&(i++,t+=(yn+o*wn)*l,e+=(vn+r*An)*l,n+=l)}return x0=Tf,pf={area:i*wn*An,cells:i,cx:n?t/n:0,cz:n?e/n:0,vol:s*wn*An}}function kf(){let i=De();if(i.cells<30)return 0;let t=[];for(let s=0;s<48;s++){let r=s/48*Math.PI*2,o=Math.cos(r),a=Math.sin(r),l=0;for(let c=.02;c<1.6;c+=.01)Dl(i.cx+o*c,i.cz+a*c)>Ye*.3&&(l=c);t.push(l)}let e=t.reduce((s,r)=>s+r,0)/t.length,n=Math.sqrt(t.reduce((s,r)=>s+(r-e)**2,0)/t.length);return ve(1-n/Math.max(.05,e)*2.4,0,1)}var Qo=0,Ar=0,jh=()=>!!(T.flipN&1),H0=()=>T.flipN>0&&!(T.flipN&1);function us(i){let t=0,e=0;for(let n=0;n<Sn;n++)Ae[n]>Ye*.3&&(t+=i[n],e++);return e?t/e:0}var Rn={};function wf(i){if(Rn[i])return Rn[i];let t=pi.find(s=>s.k===i).hand*Zo*2+4,e=new Hn(Hs[i],Tr,t),n=new Hn(Hs[i],Tr,t);return e.count=n.count=0,e.castShadow=n.castShadow=!0,e.frustumCulled=n.frustumCulled=!1,je.add(e,n),Rn[i]={top:e,und:n,list:[]}}var xe=new ke,ur=new qt;function Cl(){for(let i in Rn){let t=Rn[i],e=0,n=0;for(let s of t.list){let r=Ko(s.x,s.z),a=Dl(s.x,s.z)>Ye*.3?s.s:1e-4;if(s.side===0){xe.position.set(s.x,r-.01*s.s,s.z),xe.rotation.set(s.rx,s.ry,0),xe.scale.setScalar(a),xe.updateMatrix(),t.top.setMatrixAt(e,xe.matrix);let l=T.topCooked?ve(Ar/.6,0,1):0;ur.setHSL(0,0,s.l),ur.r*=1-.08*l,ur.g*=1-.2*l,ur.b*=1-.34*l,t.top.setColorAt(e,ur),e++}else xe.position.set(s.x,-r*.9-.006*s.s,s.z),xe.rotation.set(Math.PI+s.rx,s.ry,0),xe.scale.setScalar(a),xe.updateMatrix(),t.und.setMatrixAt(n,xe.matrix),ur.setRGB(.92*s.l,.8*s.l,.66*s.l),t.und.setColorAt(n,ur),n++}t.top.count=e,t.und.count=n,t.top.instanceMatrix.needsUpdate=t.und.instanceMatrix.needsUpdate=!0,t.top.instanceColor&&(t.top.instanceColor.needsUpdate=!0),t.und.instanceColor&&(t.und.instanceColor.needsUpdate=!0)}}function Sl(){let i=De();for(let t=0;t<200;t++){let e=i.cx+lt(-1.4,1.4),n=i.cz+lt(-1.2,1.2);if(Dl(e,n)>Ye*.7)return[e,n]}return[i.cx,i.cz]}var T=null;function G0(){T={step:"title",flour:0,dashi:0,eggs:0,mixQ:0,over:0,stirAng:0,mix:{},vol0:0,poured:0,pourDone:!1,shaped:0,pork:0,lid:0,lidOn:!1,cookT:0,b1:0,b2:0,flip:"",flipN:0,folded:!1,flew:!1,topCooked:!1,porkB:0,keepAdd:0,keepMax:null,sauceCov:0,mayoCov:0,nori:0,kat:0,tgin:0,tool:"",round:0,heat:0,hintFlags:{}},ds={},T.mixQ2=0}var ds={};G0();var Ci=Fn("#ui"),tu=Je("div","hud",Ci,'<div class="step"><b id="sn">1</b><div><span id="st"></span><small id="sd"></small></div></div>'),Il=Je("div","dots",Ci),Af=[["batter","\u8ABF\u9EB5\u7CCA"],["mix","\u52A0\u6599"],["pour","\u5012\u4E0A\u9435\u677F"],["cook","\u714E"],["flip","\u7FFB\u9762"],["sauce","\u5237\u91AC"],["top","\u6492\u6599"],["plate","\u5B8C\u6210"]];Af.forEach(()=>Je("i","",Il));var iT=Je("div","ctl",Ci,`<button data-a="snd" aria-label="\u97F3\u6548">${he.on?"\u{1F50A}":"\u{1F507}"}</button><button data-a="pause" aria-label="\u66AB\u505C">\u275A\u275A</button>`),ia=Je("div","gauges",Ci),zs=Je("div","acts",Ci),Wi=Je("div","lbls",Ci),ES=Je("div","fx",Ci),vl=Je("div","finger",Ci,"\u{1F446}"),Rf=Je("div","toast",Ci),bn=Je("div","ov",document.body),qh=0;function Ho(i,t){Rf.textContent=i,Rf.className="toast on"+(t?" "+t:""),qh=2.2}function uu(i,t,e,n){let s=Je("div","ft"+(n?" "+n:""),ES,i);s.style.left=t+"px",s.style.top=e+"px",setTimeout(()=>s.remove(),1200)}function qi(i){T.step=i;let t=Af.findIndex(e=>e[0]===i);tu.style.display=Il.style.display=t>=0&&i!=="plate"?"":"none",t>=0&&(Fn("#sn").textContent=t+1,Fn("#st").textContent=nt(Af[t][1]),[...Il.children].forEach((e,n)=>e.className=n<t?"on":n===t?"now":"")),ia.innerHTML="",zs.innerHTML="",Wi.innerHTML="",Vn=null}function ms(i){Fn("#sd").textContent=nt(i)}function Dr(i,t,e){let n=Je("button","act "+(e||""),zs,nt(i));return n.dataset.a=t,n}function gs(i,t){return Je("div","g",ia,`<div class="t">${nt(t)}<em id="${i}v"></em></div><div class="bar" id="${i}b"><div class="zone"></div><div class="mk"></div></div>`)}function Vs(i,t,e,n,s){let r=Fn("#"+i+"b");if(!r)return;r.querySelector(".mk").style.left=ve(t,0,1)*100+"%";let o=r.querySelector(".zone");e?(o.style.display="",o.style.left=e[0]*100+"%",o.style.width=(e[1]-e[0])*100+"%"):o.style.display="none",s&&(r.style.background=s),Fn("#"+i+"v").textContent=n||""}var Vn=null,_0=0;function TS(i){if(!Vn){vl.style.display="none";return}_0+=i;let t=typeof Vn=="function"?Vn():Vn;if(!t){vl.style.display="none";return}let e=1.8,n=_0%e/e,s,r,o=1,a=1;if(t.kind==="tap")s=t.a[0],r=t.a[1],o=n<.3?1.25-n:n<.45?.9:1,a=n>.85?(1-n)/.15:1;else if(t.kind==="slide"){let l=ps(ve((n-.15)/.65,0,1));s=ye(t.a[0],t.b[0],l),r=ye(t.a[1],t.b[1],l),a=n<.1?n*10:n>.88?(1-n)/.12:1}else s=t.a[0]+Math.cos(n*Math.PI*4)*t.r,r=t.a[1]+Math.sin(n*Math.PI*4)*t.r*.6;vl.style.display="block",vl.style.transform=`translate(${s-17}px,${r-4}px) scale(${o})`,vl.style.opacity=a}function fs(i,t,e){let[n,s]=Ue(t),r=Je("div","lbl"+(e?" "+e:""),Wi,nt(i));return r.style.left=n+"px",r.style.top=s+"px",r._w=t.clone(),r}function wS(){for(let i of Wi.children)if(i._w){let[t,e]=Ue(i._w);i.style.left=t+"px",i.style.top=e+"px"}}function eu(i,t){T.hintFlags[i]||(T.hintFlags[i]=1,Ho(t))}var sT=new A;function AS(){let i=Math.min(1,T.flour/4)*(1-T.mixQ);Tl.visible=i>.05,Tl.scale.set(.4+i*.8,.3+i*.9,.4+i*.8)}function Pl(){let i=T.flour*.6+T.dashi*1.6+T.eggs*.25;return{v:i,y:.04+Math.min(.28,i*.028),r:.26+Math.min(.24,i*.028)}}function du(){return T.flour?T.dashi/(T.flour*.15):0}function Os(){let i=Pl();Bo.visible=i.v>.05,Bo.position.y=i.y,Bo.scale.setScalar(i.r);let t=new qt(13213786),e=new qt(15520668).lerp(new qt(15984326),ve((du()-1)*.6,0,1)),n=T.flour?ve(T.mixQ*1.2,0,1):0;Xh.color.copy(t).lerp(e,T.flour?.35+.65*n:0),Xh.opacity=T.flour?1:.9,Xh.roughness=ye(.12,.35,n),AS(),Tl.position.y=i.y-.02,O0.forEach((o,a)=>{o.visible=a<T.eggs&&T.mixQ<.35,o.position.set(Math.cos(a*2.1+T.stirAng)*.13,i.y+.002,Math.sin(a*2.1+T.stirAng)*.13),o.scale.setScalar(1-T.mixQ*2)});let s=T.flour?Math.round((1-ve(T.mixQ,0,1))*36):0;zo.count=s;let r=new ke;for(let o=0;o<s;o++){let a=o*2.4+T.stirAng*(.6+o%5*.1),l=.05+o*37%100/100*(i.r-.08);r.position.set(Math.cos(a)*l,i.y+.008,Math.sin(a)*l),r.scale.setScalar(.6+o%3*.3),r.updateMatrix(),zo.setMatrixAt(o,r.matrix)}zo.instanceMatrix.needsUpdate=!0;for(let o of pi){let a=wl[o.k];a.list.forEach((l,c)=>{let h=l.a+T.stirAng*.8*l.sp;r.position.set(Math.cos(h)*l.d*i.r,i.y+.012-l.sink*T.mixQ2*.03,Math.sin(h)*l.d*i.r),r.rotation.set(l.rx,l.ry+T.stirAng*.5,0),r.scale.setScalar(l.fly?l.fs:1),l.fly&&r.position.copy(l.fly),r.updateMatrix(),a.im.setMatrixAt(c,r.matrix)}),a.im.count=a.list.length,a.im.instanceMatrix.needsUpdate=!0}}var Re={};Re.batter={enter(){qi("batter"),jo("batter"),T.mixQ2=0,gs("thick","\u7A20\u5EA6"),gs("stir","\u652A\u62CC"),this.refresh()},refresh(){let i=du(),t=T.flour?i<.55?nt("\u592A\u7A20"):i<.8?nt("\u504F\u7A20"):i<=1.25?nt("\u525B\u597D"):i<=1.6?nt("\u504F\u7A00"):nt("\u592A\u7A00"):nt("\u9084\u6C92\u6709\u9EB5\u7C89");Vs("thick",ve(i/2.2,0,1),[.8/2.2,1.25/2.2],t,"linear-gradient(90deg,#c9a46a,#f3e1b0 40%,#f3e1b0 60%,#e9e2d0)"),Vs("stir",ve(T.mixQ,0,1),[.85,1],T.over>4?nt("\u652A\u904E\u982D\u4E86"):T.mixQ>=.85?nt("\u6ED1\u9806"):T.mixQ>.4?nt("\u9084\u6709\u7C89\u584A"):nt("\u9084\u6C92\u652A"),"linear-gradient(90deg,#e9e2d0,#f3d89a)");let e=T.flour?T.dashi<.08?"\u2461 \u628A\u9AD8\u6E6F\u58FA\u62D6\u5230\u7897\u4E0A\u9762\u5012\u9AD8\u6E6F":T.eggs?T.mixQ<.6?"\u2463 \u624B\u6307\u5728\u7897\u88E1\u756B\u5708\u652A\u62CC":"\u53EF\u4EE5\u7E7C\u7E8C\u8ABF\u6574\uFF0C\u597D\u4E86\u5C31\u6309\u300C\u4E0B\u4E00\u6B65\u300D":"\u2462 \u9EDE\u96DE\u86CB\uFF0C\u6253\u4E00\u9846\u9032\u53BB\uFF08\u53EF\u4EE5\u4E0D\u52A0\uFF09":"\u2460 \u9EDE\u9EB5\u7C89\u76D2\uFF0C\u8200\u5E7E\u5319\u9EB5\u7C89\u9032\u7897\uFF08\u8200\u8D8A\u591A\uFF0C\u5927\u962A\u71D2\u8D8A\u5927\uFF09";ms(e),zs.innerHTML="";let n=Dr("\u4E0B\u4E00\u6B65\uFF1A\u52A0\u6599 \u2192","next");n.disabled=!(T.flour>=1&&T.dashi>=.08&&T.mixQ>=.6),Vn=()=>Tt?null:T.flour?T.dashi<.08?{kind:"slide",a:Ue(ko.clone().setY(.35)),b:Ue(oe.clone().setY(.6*me))}:T.mixQ<.6&&T.eggs?{kind:"circle",a:Ue(oe.clone().setY(.3*me)),r:46}:null:{kind:"tap",a:Ue(Jn.position.clone().setY(.25))},Wi.innerHTML="",fs("\u9EB5\u7C89",Jn.position.clone().add(new A(0,0,.36))),fs("\u9AD8\u6E6F",ko.clone().add(new A(0,0,.3))),fs("\u96DE\u86CB",Xs.position.clone().add(new A(0,0,.3)))},tap(i){if(i==="flour"){if(zi.scoop)return;if(T.flour>=7){Ho(nt("\u9EB5\u7C89\u5DF2\u7D93\u5F88\u591A\u4E86\uFF01"));return}zi.scoop=1,new A(-1.65,.2,2.05);let t=Jn.userData.scoop,e=t.position.clone(),n=t.rotation.clone(),s=t.getWorldPosition(new A);Jn.remove(t),Dt.add(t),t.position.copy(s),t.rotation.set(0,0,0),t.userData.fill.visible=!0,he.tap(),Mn(t,oe.clone().add(new A(.05,.5*me,.1)),.45,.35,()=>{jn(.3,r=>{t.rotation.z=-r*2.2},()=>{t.userData.fill.visible=!1,T.flour++,Z0(oe.clone().setY(.35*me),16777215),he.plop(),T.mixQ*=.55,Os(),Re.batter.refresh(),uu("+1 "+nt("\u5319"),...Ue(oe.clone().setY(.6*me))),Mn(t,Jn.localToWorld(e.clone()),.4,.3,()=>{Dt.remove(t),Jn.add(t),t.position.copy(e),t.rotation.copy(n),zi.scoop=0},new Ze(0,0,0))})})}else if(i==="egg"){if(zi.egg)return;if(T.eggs>=3){Ho(nt("\u86CB\u5DF2\u7D93\u5920\u4E86"));return}zi.egg=1,new A(-1.4,.25,2.15);let t=ta[2-T.eggs];t.visible=!1;let e=Gh();e.position.copy(t.position),Dt.add(e),he.tap(),Mn(e,oe.clone().add(new A(.12*me,.62*me,.05)),.45,.3,()=>{he.crack(),Dt.remove(e),Cf.opacity=1;let n=Kt(V0,Cf),s=n.clone();s.rotation.x=Math.PI;let r=oe.clone().add(new A(.12*me,.62*me,.05));n.position.copy(r),s.position.copy(r),Dt.add(n,s),jn(.4,o=>{n.position.set(r.x-o*.25,r.y+o*.1,r.z),n.rotation.z=o*1.2,s.position.set(r.x+o*.25,r.y+o*.05,r.z),s.rotation.z=Math.PI-o,n.material.opacity=1-o},()=>{Dt.remove(n,s)}),T.eggs++,T.mixQ*=.8,Os(),Re.batter.refresh(),zi.egg=0,he.plop()})}},down(i,t,e){if(i==="pitcher")return Tt={kind:"pitcher"},he.tap(),new A(-1.3,.3,2.2),!0;let n=Kn(t,e,.3*me);return n&&n.distanceTo(new A(oe.x,.3*me,oe.z))<.62*me?!T.flour&&T.dashi<.01?(Ho(nt("\u7897\u88E1\u9084\u662F\u7A7A\u7684\uFF0C\u5148\u8200\u9EB5\u7C89")),!0):(Tt={kind:"stir",last:null},Gi.visible=!0,oe.clone().setY(.2),!0):!1},move(i,t,e){if(Tt.kind==="pitcher"){let n=Kn(i,t,.6);if(!n)return;ln.position.set(n.x-.18,.6,n.z);let s=ln.localToWorld(ln.userData.spout.clone()),r=Math.hypot(s.x-oe.x,s.z-oe.z),o=r<.45*me?1.05:.15;ln.rotation.z=ye(ln.rotation.z,-o,.25),ln.rotation.y=ye(ln.rotation.y,0,.2);let a=r<.48*me&&-ln.rotation.z>.8;if(No.visible=a,a){let l=Pl(),c=ln.localToWorld(ln.userData.spout.clone());No.position.copy(c),No.scale.set(1,Math.max(.05,c.y-(oe.y+l.y*me)),1),T.dashi<1.6?(T.dashi+=e*.32,T.mixQ=Math.max(0,T.mixQ-e*.15),Math.random()<e*6&&he.pour()):eu("full",nt("\u5FEB\u6EFF\u51FA\u4F86\u4E86\uFF01")),Os(),this.refresh()}}else if(Tt.kind==="stir"){let n=Pl(),s=Kn(i,t,oe.y+n.y*me);if(!s)return;let r=s.x-oe.x,o=s.z-oe.z,a=Math.hypot(r,o),l=Math.min(a,(n.r-.05)*me),c=Math.atan2(o,r);if(Gi.position.set(oe.x+Math.cos(c)*l,oe.y+n.y*me-.04,oe.z+Math.sin(c)*l),Gi.rotation.set(.35*Math.sin(c),0,-.35*Math.cos(c)),Tt.last!=null&&a>.035*me){let h=c-Tt.last;h>Math.PI&&(h-=Math.PI*2),h<-Math.PI&&(h+=Math.PI*2),h=ve(h,-.8,.8),T.stirAng+=h;let u=Math.abs(h)/(Math.PI*2);T.flour&&(T.mixQ<1?T.mixQ=Math.min(1.2,T.mixQ+u*.26):T.over+=u),Math.random()<Math.abs(h)*.6&&he.pour(),T.over>4&&eu("over",nt("\u652A\u592A\u4E45\u6703\u51FA\u7B4B\uFF0C\u5C31\u4E0D\u84EC\u9B06\u4E86\u5594"))}Tt.last=a>.035*me?c:Tt.last,Os(),this.refresh()}},up(){Tt.kind==="pitcher"&&(No.visible=!1,Mn(ln,ko,.4,.2,null,new Ze(0,.5,0))),Tt.kind==="stir"&&(Gi.visible=!1)},next(){T.mixQ>=.6&&Re.mix.enter()}};var zi={},V0=new gn(.06*me,14,8,0,Math.PI*2,0,Math.PI/2).scale(1,1.3,1),Cf=Ve(15785152,{side:Ke,transparent:!0});{let i=Kt(V0,Cf);i.visible=!1,Dt.add(i)}Re.mix={enter(){qi("mix"),jo("mix"),ms("\u9EDE\u6599\u53F0\u4E0A\u7684\u6599\uFF0C\u4E00\u6B21\u6293\u4E00\u628A\u52A0\u9032\u7897\u88E1\uFF08\u60F3\u6293\u5E7E\u628A\u5C31\u5E7E\u628A\uFF09\u3002\u52A0\u597D\u53EF\u4EE5\u5728\u7897\u88E1\u756B\u5708\u62CC\u4E00\u62CC"),Je("div","g wide",ia,`<div class="t">${nt("\u9019\u4EFD\u52A0\u4E86")}<em id="mixn">0 ${nt("\u6A23")}</em></div><div class="mini" id="mixl"><span class="dim">${nt("\u9084\u6C92\u52A0\u6599\uFF0C\u4E5F\u53EF\u4EE5\u53EA\u5403\u9EB5\u7CCA")}</span></div>`),Dr("\u4E0B\u4E00\u6B65\uFF1A\u5012\u4E0A\u9435\u677F \u2192","next"),this.labels(),g0(),Vn=()=>Object.keys(T.mix).length||Tt?null:{kind:"tap",a:Ue(Uo.cab.clone().setY(.2))}},labels(){Wi.innerHTML="",pi.forEach(i=>{let t=fs(i.n+(T.mix[i.k]?" \xD7"+T.mix[i.k]:""),Uo[i.k].clone().add(new A(0,0,.27)),T.mix[i.k]?"on":"")})},refresh(){let i=Object.keys(T.mix);Fn("#mixn").textContent=i.length+" "+nt("\u6A23"),Fn("#mixl").innerHTML=i.length?i.map(t=>`<span>${nt(li[t])}${T.mix[t]>1?"\xD7"+T.mix[t]:""}</span>`).join(""):`<span class="dim">${nt("\u9084\u6C92\u52A0\u6599\uFF0C\u4E5F\u53EF\u4EE5\u53EA\u5403\u9EB5\u7CCA")}</span>`,this.labels()},tap(i){if(!i||!i.startsWith("mix:"))return;let t=i.slice(4),e=pi.find(o=>o.k===t);T.mix[t]=(T.mix[t]||0)+1,ds[t]=Math.min(Zo,T.mix[t]),Uo[t].clone().add(oe).multiplyScalar(.5).setY(.2),T.mixQ2=Math.max(0,(T.mixQ2||0)-.3),he.tap();let n=wl[t],s=Uo[t].clone().setY(.3),r=Pl();n.list.length>=e.hand*Zo&&n.list.splice(0,e.hand);for(let o=0;o<e.hand;o++){let a={a:At()*7,d:Math.sqrt(At())*.85,rx:lt(-.4,.4),ry:At()*6,sp:lt(.6,1.4),sink:At(),fly:s.clone().sub(oe).divideScalar(me),fs:1};n.list.push(a);let l=new A(Math.cos(a.a)*a.d*r.r,r.y+.02,Math.sin(a.a)*a.d*r.r),c=a.fly.clone(),h=o*.025;jn(.5+h,u=>{let f=ps(ve((u*(.5+h)-h)/.5,0,1));a.fly.lerpVectors(c,l,f),a.fly.y+=Math.sin(Math.PI*f)*.5},()=>{a.fly=null})}setTimeout(()=>{he.plop(),Z0(oe.clone().setY(.4*me),15984326,4)},480),uu("+ "+nt(e.n),...Ue(oe.clone().setY(.7*me))),this.refresh(),g0()},down(i,t,e){let n=Kn(t,e,.3*me);return n&&n.distanceTo(new A(oe.x,.3*me,oe.z))<.6*me?(Tt={kind:"stir",last:null},Gi.visible=!0,oe.clone().setY(.2),!0):!1},move(i,t){let e=Pl(),n=Kn(i,t,oe.y+e.y*me);if(!n)return;let s=n.x-oe.x,r=n.z-oe.z,o=Math.hypot(s,r),a=Math.min(o,(e.r-.05)*me),l=Math.atan2(r,s);if(Gi.position.set(oe.x+Math.cos(l)*a,oe.y+e.y*me-.04,oe.z+Math.sin(l)*a),Gi.rotation.set(.35*Math.sin(l),0,-.35*Math.cos(l)),Tt.last!=null&&o>.035*me){let c=l-Tt.last;c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2),c=ve(c,-.8,.8),T.stirAng+=c,T.mixQ2=Math.min(1,(T.mixQ2||0)+Math.abs(c)/(Math.PI*2)*.35),Math.random()<Math.abs(c)*.6&&he.pour()}Tt.last=o>.035*me?l:Tt.last,Os()},up(){Gi.visible=!1},next(){Re.pour.enter()}};var pr=Be(new sn(.05,.035,1,10,1,!0).translate(0,-.5,0),Ve(15520668,{roughness:.2}),!1,!1);pr.visible=!1;Dt.add(pr);var bl=0,Ro={y:.38,z:1.18},sa=Be(new fo(.58,.62,48).rotateX(-Math.PI/2).scale(1,1,.43),new is({color:16767392,transparent:!0,opacity:.35,depthWrite:!1}),!1,!1);sa.position.set(yn+Pr/2,Yt+.003,vn+na/2);sa.visible=!1;Dt.add(sa);Re.pour={enter(){qi("pour"),jo("tep"),ms("\u62D6\u8457\u7897\u5230\u9435\u677F\u4E0A\uFF0C\u9EB5\u7CCA\u6703\u843D\u5728\u624B\u6307\u4E0A\u65B9\u4E00\u9EDE\u7684\u5730\u65B9\u3002\u6574\u584A\u9435\u677F\u54EA\u88E1\u90FD\u80FD\u5012\uFF0C\u908A\u5012\u908A\u79FB\u52D5\u53EF\u4EE5\u756B\u51FA\u5F62\u72C0\uFF0C\u5206\u958B\u5012\u6703\u8B8A\u6210\u597D\u5E7E\u584A");let i=Object.keys(T.mix).reduce((n,s)=>n+pi.find(r=>r.k===s).bulk*Math.min(Zo,T.mix[s]),0),t=T.flour*1+T.dashi*2.5+T.eggs*.3+i*4;T.vol0=t*.0324,T.poured=0;let e=du();Ye=Math.max(ve(.085*(1.6-.6*e),.034,.13),T.vol0/3.1),dr=1,Ae.fill(0),hs(),xi.fill(0),Vi.fill(0),Fo.sauce.fill(0),Fo.mayo.fill(0),ae.clearRect(0,0,Wn.width,Wn.height),Lr.needsUpdate=!0;for(let n in Rn)Rn[n].list.length=0;T.queue=[];for(let n in T.mix){let s=pi.find(r=>r.k===n);for(let r=0;r<s.hand*Math.min(Zo,T.mix[n]);r++)T.queue.push(n)}for(let n=T.queue.length-1;n>0;n--){let s=Math.floor(At()*(n+1));[T.queue[n],T.queue[s]]=[T.queue[s],T.queue[n]]}T.qn=T.queue.length,clearTimeout(Ef),Of!==JSON.stringify(ds)&&Ff(),je.visible=!0,ge.position.set(0,Yt,0),ge.rotation.set(0,0,0),je.position.set(0,0,0),Bs=1,Gs.map=Io,Gs.color.set(15918800),wr(),gs("left","\u7897\u88E1\u5269\u4E0B"),Vs("left",1,null,"100%","linear-gradient(90deg,#e9e2d0,#ecd39c)"),Dr("\u958B\u706B\u714E\uFF01 \u2192","next").disabled=!0,Vn=()=>Tt||T.pourDone?null:{kind:"slide",a:Ue(Ie.position.clone().setY(.3)),b:Ue(new A(-.2,Yt,.6))},Wi.innerHTML="",fs("\u62D6\u8457\u7897\u5012\u9EB5\u7CCA",oe.clone().add(new A(0,0,.6*me)))},down(i,t,e){if(!T.pourDone&&i==="bowl")return Tt={kind:"bowl"},Wi.innerHTML="",he.tap(),!0;if(T.pourDone){let n=Kn(t,e,Yt);if(n&&Math.abs(n.x)<4&&n.z>-2.6&&n.z<2.6){Tt={kind:"shape",last:n};let s=De();return new A(s.cx,Yt,s.cz+.25),!0}}return!1},move(i,t,e){if(Tt.kind==="bowl"){let n=Kn(i,t-cs*.2,Yt)||Kn(i,t,Yt);if(!n)return;let s=ve(n.x,-3,3),r=ve(n.z,-1.25,2.2);Ie.position.lerp(new A(s,.72,r+.48*me),.85);let o=new A(Ie.position.x,Yt,Ie.position.z-.48*me),a=o.x>Zh[0]+.25&&o.x<Zh[1]-.25&&o.z>Jh[0]+.2&&o.z<Jh[1]-.25;Ie.rotation.x=ye(Ie.rotation.x,a?-1:-.1,.18);let l=a&&Ie.rotation.x<-.75&&T.poured<T.vol0;if(pr.visible=l,l){let c=Ie.localToWorld(new A(0,.36,-.5));pr.position.copy(c),pr.scale.set(1.25,Math.max(.05,c.y-Yt),1.25);let h=Math.min(T.vol0-T.poured,e*T.vol0*.45);T.poured+=h,bS(c.x,c.z,h,.14);let u=Math.floor(T.qn*T.poured/T.vol0);for(;T.qn-T.queue.length<u&&T.queue.length;){let d=T.queue.pop(),g=wf(d),_=At()*7,p=lt(0,.18);g.list.push({k:d,x:c.x+Math.cos(_)*p,z:c.z+Math.sin(_)*p,rx:lt(-.3,.3),ry:At()*6,s:lt(.85,1.15),l:lt(.85,1),side:0})}Math.random()<e*8&&he.pour();let f=1-T.poured/T.vol0;Vs("left",f,null,Math.round(f*100)+"%"),T.poured>=T.vol0-1e-6&&this.allPoured()}}else if(Tt.kind==="shape"){let n=Kn(i,t,Yt+Ro.y)||Kn(i,t,Yt);if(!n)return;let s=_i[bl],r=De(),o=Math.atan2(n.z-r.cz,n.x-r.cx),a=n.x-Math.cos(o)*Ro.z,l=n.z-Math.sin(o)*Ro.z;s.position.set(a,Yt+.005,l),s.rotation.set(0,-o-Math.PI/2,0);let c=new A(a+Math.cos(o)*.22,Yt,l+Math.sin(o)*.22),h=r,u=c.x-h.cx,f=c.z-h.cz,d=Math.sqrt(h.area/Math.PI),g=h.vol/Math.max(.01,h.area),_=0;for(let m=1;m<Ge-1;m++)for(let y=1;y<Ht-1;y++){let E=yn+y*wn,v=vn+m*An,R=Math.hypot(E-c.x,v-c.z);if(R>.26)continue;let w=y+m*Ht,x=Math.hypot(E-h.cx,v-h.cz),b=g*mr(d+.05,d-.05,x),D=.3*(1-R/.26);_+=Math.abs(b-Ae[w])*D,Ae[w]=ye(Ae[w],b,D)}hs();let p=De();if(p.vol>0){let m=h.vol/p.vol;for(let y=0;y<Sn;y++)Ae[y]*=m;hs()}_>.02&&(T.shaped+=_,Math.random()<e*5&&he.pour())}},allPoured(){for(sa.visible=!1,T.pourDone=!0,Tt=null,pr.visible=!1,he.hiss(),Mn(Ie,oe.clone(),.5,.3,()=>{T.pourDone&&T.step==="pour"&&[Jn,ln,Xs,Ie,Ir,...ta].forEach(i=>i.visible=!1)},new Ze(0,0,0)),Bo.visible=!1;T.queue.length;){let i=T.queue.pop(),t=wf(i),[e,n]=Sl();t.list.push({k:i,x:e,z:n,rx:lt(-.3,.3),ry:At()*6,s:lt(.85,1.15),l:lt(.85,1),side:0})}setTimeout(()=>this.settle(),350),El(new A(0,0,-.1),4.55),ms("\u9EB5\u7CCA\u5012\u597D\u4E86\uFF01\u624B\u6307\u6309\u8457\u93DF\u5B50\u7684\u628A\u624B\uFF0C\u7528\u93DF\u9762\u5728\u908A\u7DE3\u63A8\u4E00\u63A8\u3001\u4FEE\u5713\u4E00\u9EDE\uFF08\u4E5F\u53EF\u4EE5\u4E0D\u4FEE\uFF09\uFF0C\u597D\u4E86\u5C31\u958B\u706B"),ia.innerHTML="",gs("round","\u5F62\u72C0"),zs.querySelector("button").disabled=!1,_i[bl].visible=!0;{let i=De(),t=Math.sqrt(i.area/Math.PI);Mn(_i[bl],new A(Math.min(i.cx+t*.85,2.1),Yt+.005,i.cz),.5,.3,null,new Ze(0,-Math.PI/2,0))}Vn=()=>{if(Tt||T.shaped>.3)return null;let i=De(),t=Math.sqrt(i.area/Math.PI),e=Math.min(i.cx+t*.85,2.1)+Ro.z;return{kind:"slide",a:Ue(new A(e,Yt+Ro.y,i.cz+t*.45)),b:Ue(new A(e,Yt+Ro.y,i.cz-t*.45))}}},settle(){T.settleT=.8;for(let i in Rn){let t=Rn[i],e=t.list.filter(s=>s.side===0);e.forEach(s=>{let[r,o]=Sl(),a=[s.x,s.z];jn(.7,l=>{let c=ps(l);s.x=ye(a[0],r,c),s.z=ye(a[1],o,c)})});let n=Math.ceil(e.length*.6);for(let s=0;s<n;s++){let[r,o]=Sl();t.list.push({k:i,x:r,z:o,rx:lt(-.3,.3),ry:At()*6,s:lt(.85,1.1),l:lt(.85,1),side:1})}}},up(){Tt.kind==="bowl"&&(pr.visible=!1,T.pourDone||Mn(Ie,oe.clone(),.45,.25,null,new Ze(0,0,0)))},next(){T.pourDone&&Re.cook.enter()}};var Go=new Hn(new gn(.02,8,6,0,Math.PI*2,0,Math.PI/2),Ve(16511188,{roughness:.1,transparent:!0,opacity:.8}),80);Go.count=0;Go.frustumCulled=!1;je.add(Go);var Ns=[],Vo=new Hn(new gn(.014,8,6),Ve(14264394,{roughness:.05,metalness:.1,transparent:!0,opacity:.75}),90);Vo.count=0;Vo.frustumCulled=!1;Dt.add(Vo);var nu=[];Re.cook={enter(){qi("cook");{let i=De();El(new A(i.cx*.5,0,.45+i.cz*.3),4.35)}dr=.25,T.heat=1,T.cookT=0,ms("\u5E95\u9762\u5728\u714E\u4E86\uFF01\u628A\u8C6C\u4E94\u82B1\u62D6\u5230\u9EB5\u7CCA\u4E0A\uFF0C\u4E5F\u53EF\u4EE5\u84CB\u934B\u84CB\u60B6\u4E00\u4E0B\u3002\u908A\u7DE3\u8B8A\u91D1\u9EC3\u5C31\u53EF\u4EE5\u7FFB\u9762"),Mn(_i[bl],Ll[bl],.5,.3,null,new Ze(0,Math.PI-.12,0)),gs("cook","\u719F\u5EA6\uFF08\u5E95\u9762\uFF09"),Je("div","g wide",ia,`<div class="t">${nt("\u8C6C\u4E94\u82B1")}<em id="porkn">0 ${nt("\u7247")}</em></div><div class="t">${nt("\u934B\u84CB")}<em id="lidn">${nt("\u6C92\u84CB")}</em></div>`),Dr("\u62FF\u93DF\u5B50\u7FFB\u9762 \u2192","next"),Un.visible=!0,hi.visible=!0,[Jn,ln,Xs,Ir,Ie,...ta].forEach(i=>i.visible=!1),Wi.innerHTML="",fs("\u8C6C\u4E94\u82B1",Un.position.clone().add(new A(0,0,.5))),fs("\u934B\u84CB",Al.clone().add(new A(0,0,.55))),Vn=()=>Tt||T.pork?null:{kind:"slide",a:Ue(Un.position.clone().setY(.15)),b:Ue(new A(De().cx,Yt+.1,De().cz))},he.hiss()},refresh(){let i=jh()?Ar:Qo,t=s=>s<.25?"\u751F":s<.45?"\u5FAE\u9EC3":s<.55?"\u5FEB\u597D\u4E86":s<=.85?"\u91D1\u9EC3\uFF08\u6700\u4F73\uFF09":s<=1.05?"\u7126\u9999":"\u7126\u6389\u4E86\uFF01",e=(s,r)=>Vs(s,r/1.3,[.55/1.3,.85/1.3],nt(t(r)),"linear-gradient(90deg,#f6eed8 0%,#f3d79a 30%,#e0a050 50%,#b46a28 70%,#5a2a0c 85%,#1e0f08 100%)");e("cook",i),Fn("#upcb")&&e("upc",jh()?Qo:Ar);let n=Fn("#porkn");n&&(n.textContent=T.pork+" "+nt("\u7247"),Fn("#lidn").textContent=T.lidOn?nt("\u84CB\u8457\uFF08\u6BD4\u8F03\u5FEB\u719F\u3001\u6BD4\u8F03\u84EC\uFF09"):nt("\u6C92\u84CB")),i>.55&&i<.85&&!T.flipN&&eu("gold",nt("\u908A\u7DE3\u91D1\u9EC3\u4E86\uFF0C\u53EF\u4EE5\u7FFB\u9762\u56C9\uFF01")),i>.98&&eu("burn"+(T.flipN&1),nt("\u5FEB\u7126\u4E86\uFF01\u5FEB\u7FFB\u9762\uFF01"))},tap(i){if(i==="lid"){if(zi.lid)return;zi.lid=1;let t=De();T.lidOn?(Mn(hi,Al,.55,.8,()=>{zi.lid=0}),jn(.55,e=>hi.scale.setScalar(ye(1,.42,e))),T.lidOn=!1,$0(new A(t.cx,Yt+.3,t.cz),10),he.hiss()):(Mn(hi,new A(t.cx,Yt,t.cz),.55,.8,()=>{zi.lid=0,he.thud()}),jn(.55,e=>hi.scale.setScalar(ye(.42,1,e))),T.lidOn=!0),this.refresh()}},down(i,t,e){if(i==="pork"&&Bi.length&&!T.lidOn){let n=Bi.pop(),s=n.getWorldPosition(new A);return Un.remove(n),Dt.add(n),n.position.copy(s),Tt={kind:"pork",m:n},he.tap(),!0}return i==="pork"&&T.lidOn?(Ho(nt("\u5148\u628A\u934B\u84CB\u62FF\u8D77\u4F86")),!0):!1},move(i,t){if(Tt.kind==="pork"){let e=Kn(i,t,Yt+.3);e&&(Tt.m.position.lerp(e,.5),Tt.m.rotation.set(0,0,0))}},up(i,t){if(Tt.kind!=="pork")return;let e=Tt.m,n=Kn(i,t,Yt);if(n&&_S(n.x,n.z)){let s=lt(-.25,.25),r=.78,o=.2,a=Math.cos(s),l=Math.sin(s),c=n.x,h=n.z,u=hu(r,o,(g,_)=>{let p=c+g*a-_*l,m=h+g*l+_*a;return Ko(p,m)+.02+T.pork*.004}),f=u.attributes.position;for(let g=0;g<f.count;g++){let _=f.getX(g),p=f.getZ(g);f.setX(g,c+_*a-p*l),f.setZ(g,h+_*l+p*a)}u.computeVertexNormals(),Dt.remove(e);let d=Be(u,Jo);d.frustumCulled=!1,je.add(d),nu.push(d),T.pork++,he.hiss(),uu("+1 "+nt("\u7247"),i,t-30),this.refresh()}else Mn(e,Un.position.clone().add(new A(0,.05+Bi.length*.016,0)),.35,.2,()=>{Dt.remove(e),Un.add(e),e.position.set(lt(-.05,.05),.05+Bi.length*.016,(Bi.length%4-1.5)*.12),Bi.push(e)})},next(){T.lidOn&&this.tap("lid"),Re.flip.enter()}};Re.flip={enter(){qi("flip");{let i=De();El(new A(i.cx,0,i.cz+.4),3.5)}ms("\u5169\u652F\u93DF\u5B50\u63D2\u597D\u4E86\uFF01\u624B\u6307\u5728\u756B\u9762\u4E0A\u5F80\u4E0A\u6ED1\uFF0C\u4E00\u53E3\u6C23\u7FFB\u904E\u53BB\u3002\u592A\u6162\u6703\u6298\u8D77\u4F86\uFF0C\u592A\u7528\u529B\u6703\u98DB\u51FA\u53BB"),gs("cook","\u671D\u4E0B"),gs("upc","\u671D\u4E0A"),Re.cook.refresh(),this.ready(),Vn=()=>!T.ready||Tt||T.flipN?null:{kind:"slide",a:Ue(new A(De().cx,Yt,De().cz+.6)),b:Ue(new A(De().cx,Yt+.9,De().cz-.9))}},center(){let i=De();je.updateWorldMatrix(!0,!1);let t=je.localToWorld(new A(i.cx,0,i.cz));return t.y=Yt,t},ready(){T.ready=!1;let i=De(),t=Math.sqrt(i.area/Math.PI),e=this.center();[-1,1].forEach((n,s)=>{let r=_i[s];Mn(r,new A(e.x+n*(t-.22),Yt+.006,e.z),.4,.3,()=>{T.ready=!0},new Ze(0,n<0?Math.PI/2:-Math.PI/2,0))})},down(i,t,e){return!T.ready||T.flipping||(Tt={kind:"swipe",x0:t,y0:e,t0:performance.now(),ymin:e}),!0},move(i,t){Tt.ymin=Math.min(Tt.ymin,t)},up(i,t){if(Tt.kind!=="swipe")return;let e=Tt.y0-Math.min(t,Tt.ymin),n=Math.max(30,performance.now()-Tt.t0);if(e<cs*.12){Ho(nt("\u5F80\u4E0A\u6ED1\u9577\u4E00\u9EDE\uFF0C\u4E00\u53E3\u6C23\u7FFB\u904E\u53BB\uFF01"));return}let s=e/cs/(n/1e3);this.doFlip(s<1.15?"fold":s>5.2?"fly":"ok")},doFlip(i){i==="fold"&&T.folded&&(i="ok"),T.flipping=!0,T.ready=!1,Vn=null,he.whoosh(),zs.style.visibility="hidden",i==="fly"&&(T.flew=!0),T.flip=T.flew?"fly":T.folded||i==="fold"?"fold":"ok";let t=De(),e=this.center();ge.position.copy(e),je.position.set(-t.cx,0,-t.cz);let n=i==="fly"?2.1:i==="fold"?.4:.95,s=i==="fly"?1.15:.75,r=new A;if(i==="fly"){let d=Math.sqrt(t.area/Math.PI);r.set(lt(.4,.8)*(e.x>0?-1:1),0,lt(-.2,.2));let g=ve(e.x+r.x,Zh[0]+d,Zh[1]-d),_=ve(e.z+r.z,Jh[0]+d,Jh[1]-d);r.set(g-e.x,0,_-e.z)}let o=i==="fly"?lt(.5,1)*(At()<.5?-1:1):0,a=ge.quaternion.clone(),l=new ii,c=new ii,h=new A(1,0,0),u=new A(0,1,0),f=d=>ge.quaternion.copy(c.setFromAxisAngle(u,o*d)).multiply(l.setFromAxisAngle(h,Math.PI*d*(i==="fly"?3:1))).multiply(a);_i.forEach((d,g)=>{let _=d.position.clone();jn(.45,p=>{let m=Math.sin(Math.min(1,p*1.4)*Math.PI);d.position.y=_.y+m*.3,d.position.x=_.x+(g?-1:1)*m*.12})}),jn(s,d=>{let g=i==="fold"?ps(d)*.98:ps(d);ge.position.set(e.x+r.x*g,Yt+Math.sin(Math.PI*d)*n,e.z+r.z*g),f(g)},()=>{f(1),ge.position.set(e.x+r.x,Yt,e.z+r.z),T.flipN++,i==="fold"&&(this.fold(),T.folded=!0),T.topCooked||(T.topCooked=!0,Gs.map=Po,Gs.color.set(16777215)),Qo=us(xi),Ar=us(Vi),J0(),wr(!0),Cl(),Re.cook.refresh(),he.thud(),Co=i==="fly"?1.6:.6,$0(ge.position.clone().setY(Yt+.2),i==="ok"?14:10),jn(.35,_=>{let p=Math.sin(_*Math.PI);ge.scale.set(1+p*.06,1-p*.25,1+p*.06)},()=>ge.scale.set(1,1,1)),i==="fly"&&(this.scatter(),El(new A(ge.position.x,0,ge.position.z+.4),3.5));let[d,g]=Ue(ge.position.clone().setY(Yt+.5));if(uu(nt(i==="ok"?"\u6F02\u4EAE\uFF01\u5B8C\u7F8E\u7FFB\u9762\uFF01":i==="fold"?"\u554A\uFF0C\u6298\u8D77\u4F86\u4E86\u2026":"\u98DB\u3001\u98DB\u51FA\u53BB\u4E86\uFF01\uFF01"),d,g,i==="ok"?"big":"oops"),i==="ok"){he.ding();let _=Je("div","flash",Ci);setTimeout(()=>_.remove(),700)}setTimeout(()=>{T.step==="flip"&&(T.flipping=!1,this.ready(),ms("\u7FFB\u597D\u4E86\uFF01\u9084\u80FD\u518D\u7FFB\uFF0C\u6EFF\u610F\u4E86\u6309\u300C\u4E0B\u4E00\u6B65\u300D"),Fn(".act",zs)||Dr("\u4E0B\u4E00\u6B65\uFF1A\u5237\u91AC \u2192","next"),zs.style.visibility="")},900)})},next(){T.flipping||!T.flipN||(_i.forEach((i,t)=>Mn(i,Ll[t],.55,.3,null,new Ze(0,Math.PI+.12*(t?1:-1),0))),Re.sauce.enter())},fold(){let i=De();for(let e=0;e<Ge;e++)for(let n=0;n<Ht;n++){let s=vn+e*An;if(s<=i.cz+.02)continue;let r=i.cz-(s-i.cz),o=xS(yn+n*wn,r),a=n+e*Ht;o>=0&&(Ae[o]+=Ae[a]*.95,xi[o]=Math.max(xi[o],xi[a]),Vi[o]=Math.max(Vi[o],Vi[a])),Ae[a]=0}hs();for(let e in Rn)Rn[e].list.forEach(n=>{n.z>i.cz&&(n.z=i.cz-(n.z-i.cz))});wr(),Cl();let t=Math.sqrt(i.area/Math.PI);nu.forEach((e,n)=>{let s=e.geometry.attributes.position,r=0,o=0;for(let c=0;c<s.count;c++)r+=s.getX(c)/s.count,o+=s.getZ(c)/s.count;let a=ve(r,i.cx-t*.35,i.cx+t*.35)-r,l=i.cz-t*(.18+.22*(n%3))-o;for(let c=0;c<s.count;c++){let h=s.getX(c)+a,u=s.getZ(c)+l;s.setXYZ(c,h,Ko(h,u)+.016+n*.004,u)}s.needsUpdate=!0,e.geometry.computeVertexNormals()})},scatter(){let i=Object.keys(Rn).filter(t=>Rn[t].list.length);if(i.length)for(let t=0;t<8&&iu.length<40;t++){let e=i[t%i.length],n=new mn(Hs[e],Tr);n.castShadow=!0;let s=ge.position.clone();n.position.set(s.x+lt(-1.2,1.2),Yt+.01,s.z+lt(-.7,.7)),n.position.x=ve(n.position.x,-2.3,2.3),n.position.z=ve(n.position.z,-1.2,1.1),n.rotation.y=At()*6,Dt.add(n),iu.push(n)}}};var iu=[],Us={last:null};Re.sauce={enter(){qi("sauce");{let i=ge.position;El(new A(ye(i.x,-.12,.5),0,.5+i.z*.3),3.75)}T.heat=.25,ms("\u706B\u8F49\u5C0F\u4E86\u3002\u9EDE\u524D\u9762\u7684\u91AC\u6599\uFF0C\u7528\u624B\u6307\u5728\u5927\u962A\u71D2\u4E0A\u5237\u91AC\u3001\u756B\u7F8E\u4E43\u6ECB\uFF0C\u60F3\u600E\u9EBC\u756B\u90FD\u53EF\u4EE5"),Un.visible=!1,hi.visible=!1,["sauce","mayo","hot"].forEach((i,t)=>W0(i,t*.08)),su("sauce"),gs("sc","\u5FA1\u597D\u71D2\u91AC"),gs("my","\u7F8E\u4E43\u6ECB"),Dr("\u4E0B\u4E00\u6B65\uFF1A\u6492\u6599 \u2192","next"),this.labels(),this.refresh(),Vn=()=>Tt||T.sauceCov>.15?null:(()=>{let i=ge.position;return{kind:"slide",a:Ue(new A(i.x-.5,Yt+.1,i.z-.2)),b:Ue(new A(i.x+.5,Yt+.1,i.z+.2))}})()},labels(){Wi.innerHTML="",a0.forEach(i=>fs(i.n,Qn[i.k].userData.home.clone().add(new A(0,0,.3)),T.tool===i.k?"on":""))},refresh(){Vs("sc",ve(T.sauceCov,0,1),[.45,.9],Math.round(T.sauceCov*100)+"%","linear-gradient(90deg,#f3e1b0,#5a2a10)"),Vs("my",ve(T.mayoCov/.5,0,1),[.1,.6],T.mayoCov<.01?nt("\u9084\u6C92\u756B"):T.mayoCov<.3?nt("\u525B\u597D"):nt("\u597D\u591A"),"linear-gradient(90deg,#e9e2d0,#fffaf0)")},tap(i){i&&i.startsWith("tool:")&&(su(i.slice(5)),this.labels(),he.tap())},down(i,t,e){return i&&i.startsWith("tool:")||!T.tool?!1:(Tt={kind:"paint"},Us.last=null,S0(t,e),!0)},move(i,t){S0(i,t)},up(){Us.last=null,Us.lastW=null,q0()},next(){Re.top.enter()}};Re.top={enter(){qi("top"),ms("\u9EDE\u524D\u9762\u7684\u6D77\u82D4\u7C89\u3001\u67F4\u9B5A\u7247\u3001\u7D05\u8591\u7D72\uFF0C\u5728\u5927\u962A\u71D2\u4E0A\u9762\u6492\u3002\u67F4\u9B5A\u7247\u78B0\u5230\u71B1\u6C23\u6703\u8DF3\u821E\u5594"),["sauce","mayo","hot"].forEach(i=>X0(i)),["nori","kat","tgin"].forEach((i,t)=>W0(i,t*.08)),su("nori"),Je("div","g wide",ia,`<div class="t">${nt("\u6D77\u82D4\u7C89")}<em id="tnori">0</em></div><div class="t">${nt("\u67F4\u9B5A\u7247")}<em id="tkat">0</em></div><div class="t">${nt("\u7D05\u8591\u7D72")}<em id="ttgin">0</em></div>`),Dr("\u8D77\u934B\uFF01 \u2192","next","go"),this.labels(),Vn=()=>Tt||T.nori+T.kat>.2?null:(()=>{let i=ge.position;return{kind:"circle",a:Ue(new A(i.x,Yt+.1,i.z)),r:40}})()},labels(){Wi.innerHTML="",Xd.forEach(i=>fs(i.n,Qn[i.k].userData.home.clone().add(new A(0,0,.3)),T.tool===i.k?"on":""))},refresh(){let i=Fn("#tnori");i&&(i.textContent=T.nori<.05?nt("\u6C92\u6492"):T.nori<.6?nt("\u4E00\u9EDE"):nt("\u6EFF\u6EFF"),Fn("#tkat").textContent=T.kat+" "+nt("\u7247"),Fn("#ttgin").textContent=T.tgin?nt("\u6709"):nt("\u6C92\u653E"))},tap(i){i&&i.startsWith("tool:")&&(su(i.slice(5)),this.labels(),he.tap())},down(i,t,e){return i&&i.startsWith("tool:")?!1:(Tt={kind:"sprinkle",acc:0},b0(t,e,.05),!0)},move(i,t,e){b0(i,t,e)},up(){q0()},next(){Re.plate.enter()}};Re.plate={enter(){qi("plate"),Vn=null,T.heat=0,T.b1=us(xi),T.b2=us(Vi),Xd.forEach(n=>X0(n.k)),[Jn,ln,Xs,Ie,Ir,...ta].forEach(n=>n.visible=!1),yr.visible=!0,$o.intensity=34,yr.scale.setScalar(.01),jn(.4,n=>yr.scale.setScalar(Math.max(.01,ps(n))));let i=ge.position.clone(),t=De(),e=Math.sqrt(t.area/Math.PI);[-1,1].forEach((n,s)=>Mn(_i[s],new A(i.x+n*(e-.15),Yt+.006,i.z),.45,.25,null,new Ze(0,n<0?Math.PI/2:-Math.PI/2,0))),setTimeout(()=>{let n=new A(0,.03,2.2),s=ge.position.clone(),r=_n.position.clone(),o=r.clone().sub(s);he.whoosh(),jo("plate"),_i.forEach((a,l)=>{let c=a.position.clone().sub(s);Mn(a,n.clone().add(c).setY(.07),.9,.7)}),jn(.9,a=>{let l=ps(a);ge.position.lerpVectors(s,n,l),ge.position.y+=Math.sin(Math.PI*l)*.7,_n.position.copy(ge.position).add(o)},()=>{he.plop(),_i.forEach((a,l)=>Mn(a,Ll[l],.5,.4,null,new Ze(0,Math.PI+.12*(l?1:-1),0))),setTimeout(()=>US(),900)})},550)}};function W0(i,t){let e=Qn[i];e.visible=!0,e.scale.setScalar(.01),setTimeout(()=>jn(.35,n=>e.scale.setScalar(Math.max(.01,ps(n)*1.05-Math.sin(n*Math.PI)*.1+.05*n))),t*1e3)}function X0(i){let t=Qn[i];jn(.25,e=>t.scale.setScalar(Math.max(.01,1-e)),()=>{t.visible=!1,t.position.copy(t.userData.home)})}var ks=Be(new fo(.26,.32,32).rotateX(-Math.PI/2),new is({color:16761962,transparent:!0,opacity:.85}),!1,!1);Dt.add(ks);ks.visible=!1;function su(i){T.tool=i,ks.visible=!0,ks.position.copy(Qn[i].userData.home).setY(.01)}function q0(){let i=Qn[T.tool];if(i){if(xr.visible=!1,i.scale.set(1,1,1),T.tool==="sauce"){let t=i.userData.brush;Mn(t,new A(-.14,0,.05),.3,.1,null,new Ze(0,.3,0));return}Mn(i,i.userData.home,.35,.15,null,new Ze(0,0,0))}}var y0={mayo:new A(0,.54,0),hot:new A(0,.54,0),nori:new A(0,.3,0),kat:new A(0,.34,0),tgin:new A(.2,.13,0)},mf=new A;function Y0(i,t,e,n,s,r=.55){i.rotation.set(n,0,s),i.updateMatrixWorld(!0),mf.copy(y0[t]).applyMatrix4(i.matrixWorld).sub(i.position);let o=e.clone().sub(mf);return i.position.lerp(o,r),i.updateMatrixWorld(!0),mf.copy(y0[t]).applyMatrix4(i.matrixWorld)}var xr=Be(new sn(.007,.009,1,8,1,!0).translate(0,-.5,0),Ve(16249052,{roughness:.25}),!1,!1);xr.visible=!1;Dt.add(xr);var _n=new Ee;Dt.add(_n);function RS(i,t){Df(i,t);let e=cu.intersectObject(H0()?Bf:zf,!1)[0];return e&&e.uv?e:null}function CS(i,t){return[i*(Ht-1),(1-t)*(Ge-1)]}function v0(i,t,e,n){let[s,r]=CS(t,e),o=n/wn,a=n/An;for(let l=Math.floor(r-a);l<=Math.ceil(r+a);l++)for(let c=Math.floor(s-o);c<=Math.ceil(s+o);c++)c<0||l<0||c>=Ht||l>=Ge||((c-s)/o)**2+((l-r)/a)**2<=1&&(i[c+l*Ht]=Math.min(255,i[c+l*Ht]+1))}function M0(i,t){let e=0,n=0;for(let s=0;s<Sn;s++)Ae[s]>Ye*.3&&(n++,i[s]>=t&&e++);return n?e/n:0}var ru=0,gf=0;function S0(i,t){let e=Qn[T.tool],n=RS(i,t),s=Kn(i,t,Yt+.1);if(s){let u=Yh(s.x,s.z),f=u?u.y:Yt;if(T.tool==="sauce"){let d=e.userData.brush;e.updateMatrixWorld(!0);let g=e.worldToLocal(new A(s.x,f+.005,s.z));d.position.lerp(g,.6);let _=Us.lastW;if(_){let p=s.x-_.x,m=s.z-_.z;p*p+m*m>1e-5&&d.rotation.set(-.35,Math.atan2(p,m)+Math.PI,0)}Us.lastW=s.clone()}else{let d=Y0(e,T.tool,new A(s.x,f+.2,s.z),Math.PI-.3,0,.6),g=1-.07*(.5+.5*Math.sin(performance.now()/70));e.scale.set(g,1,g),xr.material.color.set(T.tool==="hot"?15764026:16249052),xr.visible=!0,xr.position.copy(d),xr.scale.set(1,Math.max(.02,d.y-f),1)}}if(!n){Us.last=null;return}let r=n.uv.x,o=n.uv.y,a=r*Wn.width,l=(1-o)*Wn.height,c=Wn.width/Pr,h=Us.last;if(Us.last=[a,l,r,o],ae.save(),ae.lineCap=ae.lineJoin="round",T.tool==="sauce"){let u=.09*c,f=h?Math.max(1,Math.ceil(Math.hypot(a-h[0],l-h[1])/(u*.35))):1;for(let d=1;d<=f;d++){let g=h?ye(h[0],a,d/f):a,_=h?ye(h[1],l,d/f):l,p=ae.createRadialGradient(g,_,0,g,_,u);p.addColorStop(0,"rgba(78,34,12,.5)"),p.addColorStop(.7,"rgba(84,38,14,.32)"),p.addColorStop(1,"rgba(88,40,14,0)"),ae.fillStyle=p,ae.beginPath(),ae.arc(g,_,u,0,7),ae.fill(),v0(Fo.sauce,ye(h?h[2]:r,r,d/f),ye(h?h[3]:o,o,d/f),.07)}T.sauceCov=M0(Fo.sauce,2)}else{let u=T.tool==="hot",f=.024*c,d=h||[a-.5,l],g=(_,p,m,y)=>{ae.strokeStyle=_,ae.lineWidth=p,ae.beginPath(),ae.moveTo(d[0]+m,d[1]+y),ae.lineTo(a+m,l+y),ae.stroke()};if(g(u?"rgba(170,70,20,.55)":"rgba(150,130,90,.45)",f*1.25,1.5,2),g(u?"#f08a3a":"#f4ecd2",f,0,0),g(u?"#ffb070":"#fffdf6",f*.55,-f*.12,-f*.15),g("rgba(255,255,255,.85)",f*.18,-f*.2,-f*.25),h){let _=Math.ceil(Math.hypot(a-d[0],l-d[1])/6);for(let p=1;p<=_;p++)v0(Fo.mayo,ye(d[2],r,p/_),ye(d[3],o,p/_),.03)}T.mayoCov=M0(Fo.mayo,1),T.usedHot=T.usedHot||u,Math.random()<.3&&he.shake()}ae.restore(),ru=1,Re.sauce.refresh()}var vr=new Hn($d(),Ve(16777215,{vertexColors:!0,roughness:.65,side:Ke}),220);vr.count=0;vr.castShadow=!0;vr.frustumCulled=!1;_n.add(vr);var Mr=[],Wo=new Hn(Hs.gin,Tr,90);Wo.count=0;Wo.frustumCulled=!1;_n.add(Wo);var Xo=[],qo=new Hn(new gn(.006,4,3),Ve(4028962,{roughness:.8}),300);qo.count=0;qo.frustumCulled=!1;Dt.add(qo);var Fs=[],Zn=new A;function Yh(i,t){return je.updateWorldMatrix(!0,!1),Zn.set(i,ge.position.y,t),je.worldToLocal(Zn),Dl(Zn.x,Zn.z)<=Ye*.3?null:{y:ge.position.y+(H0()?Ko(Zn.x,Zn.z)+(T.pork?.028:.006):Ko(Zn.x,Zn.z)*.9+.004),u:(Zn.x-yn)/Pr,v:1-(Zn.z-vn)/na}}function b0(i,t,e){let n=Qn[T.tool],s=Kn(i,t,Yt+.1);if(!s)return;let r=performance.now(),o=T.tool==="nori"?Math.PI-.35:T.tool==="kat"?Math.PI*.72:0,a=T.tool==="nori"?Math.sin(r/60)*.22:T.tool==="tgin"?1.05:0,l=Y0(n,T.tool,new A(s.x,Yt+(T.tool==="tgin"?.3:.38)+(T.tool==="nori"?Math.sin(r/60)*.03:0),s.z),o,a,.6);Tt.acc+=e;let c=T.tool==="nori"?.02:T.tool==="kat"?.06:.12;for(;Tt.acc>c;){Tt.acc-=c;let h=l.x+lt(-.06,.06),u=l.z+lt(-.06,.06);T.tool==="nori"?(Fs.length<300&&Fs.push({x:h,z:u,y:l.y,vy:-.3}),Math.random()<.3&&he.shake()):T.tool==="kat"?Mr.length<220&&Mr.push({x:h-_n.position.x,z:u-_n.position.z,y:l.y-_n.position.y,vy:-.2,land:0,ph:At()*6,ry:At()*6,rx:lt(-.3,.3),s:lt(.8,1.3)}):Xo.length<90&&Xo.push({x:h-_n.position.x,z:u-_n.position.z,y:l.y-_n.position.y,vy:0,land:0,ry:At()*6,rx:lt(-.3,.3)})}}function IS(i,t){for(let n=Fs.length-1;n>=0;n--){let s=Fs[n];s.vy-=i*6,s.y+=s.vy*i,s.sf===void 0&&(s.sf=Yh(s.x,s.z));let r=s.sf?s.sf.y:ge.position.y;if(s.y<=r){let o=s.sf;if(o){let a=o.u*Wn.width,l=(1-o.v)*Wn.height;ae.fillStyle=At()<.5?"#3d7a22":"#5c9a2c";for(let c=0;c<3;c++)ae.beginPath(),ae.arc(a+lt(-6,6),l+lt(-6,6),lt(1.2,2.6),0,7),ae.fill();T.nori+=.004,ru=1}Fs.splice(n,1)}}qo.count=Fs.length,Fs.forEach((n,s)=>{xe.position.set(n.x,n.y,n.z),xe.rotation.set(0,0,0),xe.scale.setScalar(1),xe.updateMatrix(),qo.setMatrixAt(s,xe.matrix)}),qo.instanceMatrix.needsUpdate=!0;let e=T.step==="plate"||T.step==="top"||T.step==="result"?1:.6;Mr.forEach((n,s)=>{if(!n.land){n.vy-=i*3,n.y+=n.vy*i,n.sf===void 0&&(n.sf=Yh(n.x+_n.position.x,n.z+_n.position.z));let o=(n.sf?n.sf.y:Yt)-_n.position.y+.01;n.gy=o,n.y<=o&&(n.y=o,n.land=1)}let r=n.land?e:0;xe.position.set(n.x,n.y+r*.008*Math.sin(t*9+n.ph),n.z),xe.rotation.set(n.rx+r*.45*Math.sin(t*7+n.ph),n.ry+r*.2*Math.sin(t*3+n.ph),r*.35*Math.cos(t*8+n.ph*1.3)),xe.scale.setScalar(n.s),xe.updateMatrix(),vr.setMatrixAt(s,xe.matrix)}),vr.count=Mr.length,vr.instanceMatrix.needsUpdate=!0,T.kat=Mr.length,Xo.forEach((n,s)=>{if(!n.land){n.vy-=i*4,n.y+=n.vy*i,n.sf===void 0&&(n.sf=Yh(n.x+_n.position.x,n.z+_n.position.z));let r=(n.sf?n.sf.y:Yt)-_n.position.y+.008;n.y<=r&&(n.y=r,n.land=1)}xe.position.set(n.x,n.y,n.z),xe.rotation.set(n.rx,n.ry,0),xe.scale.setScalar(1.3),xe.updateMatrix(),Wo.setMatrixAt(s,xe.matrix)}),Wo.count=Xo.length,Wo.instanceMatrix.needsUpdate=!0,T.tgin=Xo.length,T.step==="top"&&Re.top.refresh()}var PS=Sr(128,128,i=>{let t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,.55)"),t.addColorStop(.5,"rgba(255,255,255,.18)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,128,128)}),fu=[];for(let i=0;i<18;i++){let t=new Ca(new oo({map:PS,transparent:!0,opacity:0,depthWrite:!1}));t.visible=!1,Dt.add(t),fu.push({s:t,life:0,max:1})}function ou(i,t){let e=fu.find(n=>n.life<=0);e&&(e.s.position.copy(i),e.s.material.color.set(16777215),e.life=e.max=lt(1.2,2.2),e.big=t||1,e.s.visible=!0,e.vx=lt(-.08,.08))}function $0(i,t){for(let e=0;e<t;e++)ou(i.clone().add(new A(lt(-.5,.5),lt(0,.2),lt(-.4,.4))),1.4)}function Z0(i,t,e=6){for(let n=0;n<e;n++){let s=fu.find(r=>r.life<=0);if(!s)return;s.s.position.copy(i).add(new A(lt(-.15,.15),lt(0,.1),lt(-.15,.15))),s.s.material.color.set(t),s.life=s.max=.7,s.big=.7,s.s.visible=!0,s.vx=lt(-.1,.1)}}function LS(i){for(let t of fu){if(t.life<=0)continue;t.life-=i;let e=1-t.life/t.max;t.s.position.y+=i*.45,t.s.position.x+=t.vx*i,t.s.scale.setScalar((.35+e*.8)*t.big),t.s.material.opacity=Math.sin(e*Math.PI)*.22,t.life<=0&&(t.s.visible=!1)}}function J0(){T.porkB=Math.max(T.porkB,Math.min(1,jh()?Ar*1.2:Qo*(T.lidOn?1.2:.8)));let i=T.porkB,t=T.topCooked?ve(Ar/.5,0,1):0;Jo.color.setRGB(1-.08*t,1-.14*i-.26*t,1-.24*i-.32*t)}var E0=!1,xf=0,_f=0,yf=0,vf=0,Mf=0;function DS(i){if(!je.visible)return;if(dr>0&&(T.step==="pour"||T.step==="cook")){vf+=i*150;let n=Math.min(60,Math.floor(vf));vf-=n,n&&(MS(n,.2*dr),T.step==="pour"&&SS()),T.step==="cook"&&(dr=Math.max(0,dr-i*.35))}if(T.step==="pour"&&T.pourDone&&(Mf+=i,Mf>.4)){Mf=0;let n=kf();Vs("round",n,[.85,1],n>=.9?nt("\u5F88\u5713\uFF01"):n>=.75?nt("\u9084\u7B97\u5713"):nt("\u6709\u9EDE\u6B6A"),"linear-gradient(90deg,#c97a5a,#f3e1b0 60%,#9be27a)")}let t=T.heat;if(t>0){let n=T.flip!=="",s=jh(),r=(s?.06:.048)*t*(T.lidOn?1.35:1),o=s?Vi:xi,a=i*r;if(T.flipN>=2&&T.step!=="flip"&&(T.keepMax===null&&(T.keepMax=Math.max(0,.8-us(o))),a=Math.min(a,T.keepMax-T.keepAdd),T.keepAdd+=a),a>0)for(let c=0;c<Sn;c++)Ae[c]>.001&&(o[c]+=a*(.9+.2*Qh[c]));!n&&T.lidOn&&(T.lid+=i,Bs=Math.min(1.22,Bs+i*.02)),(!n||T.step==="flip")&&J0();let l=Qo;if(!n&&l>.2&&Ns.length<60&&Math.random()<i*14*l){let[c,h]=Sl();Ns.push({x:c,z:h,t:0,max:lt(.8,2),s:lt(.6,1.4)})}for(_f+=i*(n?3:2+l*6)*t;_f>1;){_f--;let c=De(),h=n?ge.position:new A(c.cx,0,c.cz);ou(new A(h.x+lt(-.7,.7),Yt+.15,h.z+lt(-.5,.5)),T.lidOn?.5:1)}he.sizzle(T.lidOn?.35:.4+.6*t)}else he.sizzle(T.step==="pour"&&T.poured>0?.5:0);for(let n=Ns.length-1;n>=0;n--){let s=Ns[n];s.t+=i,(s.t>s.max||T.flip)&&(Ns.splice(n,1),!T.flip&&Math.random()<.3&&he.pop())}if(Go.count=Ns.length,Ns.forEach((n,s)=>{let r=n.t/n.max,o=n.s*(r<.8?r/.8:1-(r-.8)*5);xe.position.set(n.x,Ko(n.x,n.z)+.002,n.z),xe.rotation.set(0,0,0),xe.scale.set(o,o*.8,o),xe.updateMatrix(),Go.setMatrixAt(s,xe.matrix)}),Go.instanceMatrix.needsUpdate=!0,yf+=i,yf>.12){yf=0;let n=0;if(t>0||T.step==="pour"&&T.poured>0){let s=De();for(let r=0;r<400&&n<70;r++){let o=1+Math.floor(At()*(Ht-2)),a=1+Math.floor(At()*(Ge-2)),l=o+a*Ht;Ae[l]>Ye*.05&&Ae[l]<Ye*.45&&(Zn.set(yn+o*wn+lt(-.02,.02),0,vn+a*An+lt(-.02,.02)),je.localToWorld(Zn),xe.position.set(Zn.x,Yt,Zn.z),xe.rotation.set(0,0,0),xe.scale.set(lt(.4,1.3),lt(.3,.7),lt(.4,1.3)),xe.updateMatrix(),Vo.setMatrixAt(n++,xe.matrix))}}Vo.count=n,Vo.instanceMatrix.needsUpdate=!0}xf+=i;let e=T.step==="pour"||dr>0||T.lidOn&&Bs<1.22||T.settleT>0;xf>(e?.1:.2)&&(!T.flip||T.step==="flip")&&(xf=0,Qo=us(xi),Ar=us(Vi),e||E0?(wr(!0),Cl(),E0=!1):wr("color"),(T.step==="cook"||T.step==="flip")&&Re.cook.refresh()),T.settleT>0&&(T.settleT-=i)}function Ml(i){return Math.max(1,Math.min(5,Math.round(i)))}function NS(){let i=De(),t={flip:T.flip,b1:T.b1,b2:T.b2,ratio:du(),mix:T.mix,kinds:Object.keys(T.mix).length,pork:T.pork,lid:T.lid,area:i.area,round:T.round=kf(),sauceCov:T.sauceCov,mayoCov:T.mayoCov,nori:T.nori,kat:T.kat,tgin:T.tgin},e=(c,h,u)=>c>=h&&c<=u?5:c<h?ve(5-(h-c)*10,1,4):ve(5-(c-u)*9,1,4),n={batter:Ml(5-Math.abs(Math.log(Math.max(.2,t.ratio)))*4-(T.over>4?1:0)),cook:Ml((e(t.b1,.55,.85)*2+e(t.b2,.25,.9))/3),flip:t.flip==="ok"?5:2,shape:Ml(1+t.round*4.3),sauce:Ml(t.sauceCov<.05?2:t.sauceCov>.93?3:2+t.sauceCov*3.4+(t.mayoCov>.03&&t.mayoCov<.45?1:0)),deco:Ml(1+(t.nori>.08?1.5:0)+(t.kat>15?1.5:0)+(t.kinds?.6:0)+(t.pork?.6:0))},s={batter:14,cook:26,flip:18,shape:14,sauce:14,deco:14};t.score=Math.round(Object.keys(s).reduce((c,h)=>c+s[h]*(n[h]-1)/4,0)),t.rank=t.score>=90?"S":t.score>=75?"A":t.score>=60?"B":t.score>=40?"C":"D",t.stars=n,t.end=lr.find(c=>c.c(t));let r=t.b1>1.12?"\u70AD\u70E4":t.b1<.28?"\u534A\u719F":t.lid>3?"\u84EC\u9B06":t.b1>.85?"\u7126\u9999":"\u9EC3\u91D1",o=c=>!!t.mix[c],a=t.kinds>=9?"\u4EC0\u9326\u5168\u9910":t.pork&&o("kim")?"\u8C5A\u6CE1\u83DC":o("mochi")&&o("chz")?"\u9EBB\u7CEC\u8D77\u53F8":o("mnt")&&o("chz")?"\u660E\u592A\u5B50\u8D77\u53F8":o("ebi")+o("ika")+o("tako")>=2?"\u6D77\u9BAE":t.pork>=3?"\u8C6C\u4E94\u82B1":o("tako")?"\u7AE0\u9B5A":o("ebi")?"\u8766\u4EC1":o("ika")?"\u9B77\u9B5A":o("chz")?"\u8D77\u53F8":o("corn")?"\u7389\u7C73":o("kim")?"\u6CE1\u83DC":t.pork?"\u8C6C\u8089":o("cab")?"\u9AD8\u9E97\u83DC":"\u539F\u5473",l=T.folded?"\u534A\u6708":t.round>=.9?"\u5713\u6708":t.area>3?"\u5DE8\u7121\u9738":t.area<1.2?"\u8FF7\u4F60":"";return t.name=r+a+l+"\u5927\u962A\u71D2",t}function Hf(i=900){cn.render(Dt,Tn);let t=cn.domElement,e=document.createElement("canvas"),n=t.width/t.height,s=Math.round(i/n);return e.width=i,e.height=s,e.getContext("2d").drawImage(t,0,0,i,s),e}function US(){let i=NS();T.res=i,T.step="result",Er=1e-4;let t=!Qe.e[i.end.id];Qe.e[i.end.id]=(Qe.e[i.end.id]||0)+1,Qe.n++;let e=i.score>Qe.best;Qe.best=Math.max(Qe.best,i.score),I0(),t?he.fanfare():he.ding(),i.isNew=t,i.best=e,i.say=i.end.say[Math.floor(At()*i.end.say.length)],setTimeout(()=>{let n=Hf(320),s=document.createElement("canvas");s.width=160,s.height=120;let r=s.getContext("2d"),o=n.height*4/3;r.drawImage(n,(n.width-o)/2,0,o,n.height,0,0,160,120),(t||!Pf()[i.end.id])&&hS(i.end.id,s.toDataURL("image/jpeg",.7))},600),Rr.S.on?Rr.served(i):K0()}function K0(){let i=T.res,t=i.isNew,e=i.best,n=i.say,s=(o,a)=>`<div class="sr"><span>${nt(a)}</span><b>${"\u2605".repeat(i.stars[o])}<i>${"\u2605".repeat(5-i.stars[o])}</i></b></div>`,r=[...Object.keys(i.mix).map(o=>nt(li[o])),i.pork?nt("\u8C6C\u4E94\u82B1")+"\xD7"+i.pork:""].filter(Boolean).join("\u3001")||nt("\u53EA\u6709\u9EB5\u7CCA");bn.className="ov on res",bn.innerHTML=`<div class="rcard">
    <div class="rk rk${i.rank}">${i.rank}</div>
    <div class="rn">${nt(i.name)}</div>
    <div class="re">${i.end.e} ${nt("\u7D50\u5C40")}\uFF1A<b>${nt(i.end.t)}</b>${t?'<span class="new">NEW!</span>':""}</div>
    <div class="rs">\u300C${nt(n)}\u300D</div>
    <div class="rsc">${s("batter","\u9EB5\u7CCA")}${s("cook","\u706B\u5019")}${s("flip","\u7FFB\u9762")}${s("shape","\u5F62\u72C0")}${s("sauce","\u91AC\u6C41")}${s("deco","\u64FA\u76E4")}</div>
    <div class="rsum">${nt("\u5206\u6578")} <b>${i.score}</b>${e?`<span class="new">${nt("\u65B0\u7D00\u9304")}</span>`:""}\u3000<small>${nt("\u7528\u6599")}\uFF1A${r}</small></div>
    <div class="rb"><button data-a="card">\u{1F4F8} ${nt("\u5B58\u6210\u5361\u7247")}</button><button data-a="again">\u{1F501} ${nt("\u518D\u505A\u4E00\u4EFD")}</button><button data-a="book">\u{1F4D6} ${nt("\u5716\u9451")} ${Object.keys(Qe.e).length}/${lr.length}</button><button data-a="exit">${br?"\u{1F3E0} "+nt("\u96E2\u958B"):"\u{1F3E0} "+nt("\u6A19\u984C")}</button></div></div>`}function FS(){let i=T.res;bn.querySelector(".rcard").style.visibility="hidden";let t=Hf(1e3);bn.querySelector(".rcard").style.visibility="";let e=document.createElement("canvas");e.width=1200,e.height=700;let n=e.getContext("2d");n.fillStyle="#2a170e",n.fillRect(0,0,1200,700);let s=t.height*680/680;n.save(),n.beginPath(),n.roundRect(20,20,700,660,24),n.clip(),n.drawImage(t,(t.width-t.height*700/660)/2,0,t.height*700/660,t.height,20,20,700,660),n.restore(),n.fillStyle="#fff6e0",n.font='bold 26px "Noto Sans CJK TC","Noto Sans TC",sans-serif',n.fillText(nt("\u4E7E\u676F\uFF01\u5C45\u9152\u5C4B\u30FB\u5927\u962A\u71D2\u5DE5\u574A"),750,70),n.fillStyle="#f0a24a",n.font="bold 120px sans-serif",n.fillText(i.rank,750,210),n.fillStyle="#fff6e0",n.font='bold 40px "Noto Sans CJK TC",sans-serif',T0(n,nt(i.name),750,280,420,48),n.font='28px "Noto Sans CJK TC",sans-serif',n.fillStyle="#ffc27a",n.fillText(`${i.end.e} ${nt(i.end.t)}`,750,400),n.fillStyle="#e9d8bf",n.font='24px "Noto Sans CJK TC",sans-serif',T0(n,`\u300C${nt(i.say)}\u300D`,750,450,420,34),n.fillStyle="#fff6e0",n.font="bold 30px sans-serif",n.fillText(`${nt("\u5206\u6578")} ${i.score}`,750,560),n.font='20px "Noto Sans CJK TC",sans-serif',n.fillStyle="#bfa88a";let r=new Date;n.fillText(`${r.getFullYear()}/${r.getMonth()+1}/${r.getDate()}\u3000#${Qe.n}`,750,650);let o=e.toDataURL("image/jpeg",.9),a=Je("div","cardv",bn,`<img src="${o}" alt=""><p>${nt("\u9577\u6309\u5716\u7247\u53EF\u4EE5\u5B58\u5230\u76F8\u7C3F\uFF0C\u6216\u6309\u4E0B\u8F09")}</p><div class="rb"><a download="okonomiyaki-${Qe.n}.jpg" href="${o}"><button>\u2B07 ${nt("\u4E0B\u8F09")}</button></a><button data-a="cardx">${nt("\u95DC\u9589")}</button></div>`)}function T0(i,t,e,n,s,r){let o="",a=n;for(let l of t)i.measureText(o+l).width>s?(i.fillText(o,e,a),o=l,a+=r):o+=l;i.fillText(o,e,a)}function OS(){let i=Pf();bn.className="ov on book",bn.innerHTML=`<div class="bk"><h2>\u{1F4D6} ${nt("\u5927\u962A\u71D2\u5716\u9451")} <small>${Object.keys(Qe.e).length} / ${lr.length}</small></h2><div class="bgrid">${lr.map(t=>Qe.e[t.id]?`<div class="be"><div class="bi">${i[t.id]?`<img src="${i[t.id]}" alt="">`:t.e}</div><b>${t.e} ${nt(t.t)}</b><small>\xD7${Qe.e[t.id]}</small></div>`:`<div class="be lock"><div class="bi">\uFF1F</div><b>\uFF1F\uFF1F\uFF1F</b><small>${nt(t.h)}</small></div>`).join("")}</div><p class="bst">${nt("\u505A\u904E")} ${Qe.n} ${nt("\u4EFD")}\u30FB${nt("\u6700\u9AD8\u5206")} ${Qe.best}</p><div class="rb"><button data-a="bookx">${nt("\u95DC\u9589")}</button></div></div>`}function au(){T.step="title",jo("title"),qi("title"),tu.style.display=Il.style.display="none",Er=0,bn.className="ov on title",bn.innerHTML=`<div class="tt"><div class="tl">\u{1F95E}</div><h1>${nt("\u5927\u962A\u71D2\u5DE5\u574A")}</h1><p>${nt("\u81EA\u5DF1\u8ABF\u9EB5\u7CCA\u3001\u6311\u6599\u3001\u7FFB\u9762\u3001\u756B\u91AC\u3002\u6BCF\u4E00\u4EFD\u90FD\u662F\u7368\u4E00\u7121\u4E8C\u7684")}</p><div class="rb col"><button data-a="shop" class="go">\u{1F3EE} ${nt("\u958B\u9580\u63A5\u5BA2")}</button><button data-a="start">${nt("\u81EA\u7531\u505A\u4E00\u4EFD")}</button><button data-a="book">\u{1F4D6} ${nt("\u5716\u9451")} ${Object.keys(Qe.e).length}/${lr.length}</button>${br?`<button data-a="exit">\u{1F3E0} ${nt("\u96E2\u958B")}</button>`:""}</div>${Qe.n?`<small>${nt("\u505A\u904E")} ${Qe.n} ${nt("\u4EFD")}\u30FB${nt("\u6700\u9AD8\u5206")} ${Qe.best}</small>`:""}</div>`}function BS(){Nl(),Ye=.085,ds={cab:2,ebi:1,ika:1,oni:1,ten:1},Ff();let i=-.2,t=-.1,e=.8,n=-.12;for(let l=0;l<Ge;l++)for(let c=0;c<Ht;c++){let h=yn+c*wn,u=vn+l*An,f=Math.atan2(u-t,h-i),d=.98*(1+.03*Math.sin(3*f+1)+.02*Math.sin(7*f)),g=Math.hypot(h-i,u-t);Ae[c+l*Ht]=.095*mr(d+.04,d-.06,g),xi[c+l*Ht]=.7}hs();for(let l in ds){let c=wf(l);for(let h=0;h<14;h++){let[u,f]=Sl();c.list.push({k:l,x:u,z:f,rx:lt(-.3,.3),ry:At()*6,s:1,l:lt(.85,1),side:1})}}je.visible=!0,ge.position.set(e,Yt,n),je.position.set(-i,0,-t),ge.rotation.set(Math.PI,.25,0),wr(),Cl(),ae.save();let s=Wn.width/Pr,r=Wn.height/na,o=(i-yn)*s,a=(t-vn)*r;ae.fillStyle="rgba(62,24,9,.9)",ae.beginPath(),ae.ellipse(o,a,.86*s,.86*r,0,0,7),ae.fill(),ae.lineCap="round";for(let l=-.8;l<=.8;l+=.16)for(let c of[1,-1]){let h=Math.sqrt(Math.max(0,.6400000000000001-l*l*.5)),u=[o+(l-c*h*.7)*s,a+-h*.7*r],f=[o+(l+c*h*.7)*s,a+h*.7*r];for(let[d,g]of[["rgba(150,130,90,.45)",13],["#f4ecd2",10],["#fffdf6",5]])ae.strokeStyle=d,ae.lineWidth=g,ae.beginPath(),ae.moveTo(...u),ae.lineTo(...f),ae.stroke()}for(let l=0;l<500;l++){let c=At()*7,h=Math.sqrt(At())*.8;ae.fillStyle=At()<.5?"#3d7a22":"#5c9a2c",ae.beginPath(),ae.arc(o+Math.cos(c)*h*s,a+Math.sin(c)*h*r,lt(1.2,2.4),0,7),ae.fill()}ae.restore(),Lr.needsUpdate=!0;for(let l=0;l<110;l++){let c=At()*7,h=Math.sqrt(At())*.75;Mr.push({x:e+Math.cos(c)*h,z:n+Math.sin(c)*h,y:Yt+.6+At()*.6,vy:0,land:0,ph:At()*6,ry:At()*6,rx:lt(-.3,.3),s:lt(.8,1.3)})}T.flip="ok",T.flipN=1}function Nl(){G0(),je.visible=!1,Ae.fill(0),hs();for(let i in Rn)Rn[i].list.length=0;for(Cl(),zs.style.visibility="",Jo.color.setRGB(1,1,1),nu.forEach(i=>{i.geometry.dispose(),je.remove(i)}),nu.length=0;Bi.length<8;){let i=Be(hu(.78,.2,e=>.02*Math.cos(e*4)),Uf),t=Bi.length;i.position.set(lt(-.05,.05),.05+t*.016,(t%4-1.5)*.12),i.rotation.y=lt(-.15,.15),Un.add(Xi(i,"pork")),Bi.push(i)}iu.forEach(i=>Dt.remove(i)),iu.length=0,Jo.color.set(16777215),Mr.length=0,Xo.length=0,Fs.length=0,Ns.length=0,ae.clearRect(0,0,Wn.width,Wn.height),Lr.needsUpdate=!0,ge.position.set(0,Yt,0),ge.rotation.set(0,0,0),ge.scale.set(1,1,1),je.position.set(0,0,0),_n.position.set(0,0,0),Bs=1,[Jn,ln,Xs,Ie,Ir,...ta].forEach(i=>i.visible=!0),yr.visible=!1,$o.intensity=16,Ie.position.copy(oe),Ie.rotation.set(0,0,0),ln.position.copy(ko),Un.visible=!1,sa.visible=!1,hi.visible=!1,hi.position.copy(Al),hi.scale.setScalar(.42),Object.keys(Qn).forEach(i=>{Qn[i].visible=!1,Qn[i].position.copy(Qn[i].userData.home)}),ks.visible=!1,_i.forEach((i,t)=>{i.position.copy(Ll[t]),i.rotation.set(0,Math.PI+.12*(t?1:-1),0)}),pi.forEach(i=>{wl[i.k].list.length=0,wl[i.k].im.count=0}),Os(),Er=0}Un.visible=!1;hi.visible=!1;function If(){bn.className="ov",bn.innerHTML="",Nl(),Re.batter.enter()}function zS(){try{if(br&&parent!==window){parent.postMessage({type:"okfx"},location.origin);return}}catch{}Nl(),au()}var Q0=()=>nt("\u756B\u8CEA")+"\uFF1A"+nt(Do?"\u9AD8\u756B\u8CEA":"\u6D41\u66A2"),j0=()=>nt("\u986F\u793A\u9806\u66A2\u5EA6")+"\uFF1A"+nt(gr?"\u958B":"\u95DC");function kS(){bn.className="ov on pz",bn.innerHTML=`<div class="bk small"><h2>${nt("\u66AB\u505C")}</h2><div class="rb col"><button data-a="resume" class="go">${nt("\u7E7C\u7E8C")}</button><button data-a="restart">${nt("\u91CD\u65B0\u505A\u9019\u4E00\u4EFD")}</button><button data-a="totitle">${nt("\u56DE\u6A19\u984C")}</button><button data-a="hq">${Q0()}</button><button data-a="perf">${j0()}</button>${br?`<button data-a="exit">\u{1F3E0} ${nt("\u96E2\u958B")}</button>`:""}</div></div>`,T.paused=!0}var Tt=null;document.addEventListener("click",i=>{let t=i.target.closest("[data-a]");if(!t)return;let e=t.dataset.a;if(he.tap(),!Rr.act(e))if((e==="totitle"||e==="start"||e==="again")&&Rr.close(),e==="next"){let n=Re[T.step];n&&n.next&&n.next()}else if(e==="snd")t.textContent=he.toggle()?"\u{1F50A}":"\u{1F507}";else if(e==="pause")kS();else if(e==="hq")Do=!Do,p0("izakaya-okf-hq",Do?"1":"0"),bf=Math.min(window.devicePixelRatio||1,Do?2:1.5),cn.setPixelRatio(bf),Lf(),t.textContent=Q0();else if(e==="perf")gr=!gr,p0("izakaya-okf-perf",gr?"1":"0"),lu.style.display=gr?"block":"none",xn.n=0,xn.t0=0,xn.max=0,t.textContent=j0();else if(e==="resume")bn.className="ov",bn.innerHTML="",T.paused=!1;else if(e==="restart")If();else if(e==="totitle")Nl(),au();else if(e==="start"||e==="again")If();else if(e==="book")OS();else if(e==="bookx")T.res&&T.step==="result"?HS():au();else if(e==="card")FS();else if(e==="cardx"){let n=bn.querySelector(".cardv");n&&n.remove()}else e==="exit"&&zS()});function HS(){Rr.S.on?Rr.show():K0()}Yo.addEventListener("pointerdown",i=>{if(T.paused||bn.classList.contains("on"))return;Yo.setPointerCapture(i.pointerId);let t=Re[T.step];if(!t)return;let e=U0(i.clientX,i.clientY,Nf.filter(s=>s.visible&&s.parent&&s.parent.visible!==!1)),n=e?F0(e.object):null;if(Tt=null,t.down&&t.down(n,i.clientX,i.clientY)){Tt=Tt||{kind:"x"},Tt.tapId=n,Tt.sx=i.clientX,Tt.sy=i.clientY,Tt.moved=0;return}Tt={kind:"tap",tapId:n,sx:i.clientX,sy:i.clientY,moved:0}});Yo.addEventListener("pointermove",i=>{Tt&&(Tt.moved=Math.max(Tt.moved,Math.hypot(i.clientX-Tt.sx,i.clientY-Tt.sy)),Tt.px=i.clientX,Tt.py=i.clientY)});function tg(i){if(!Tt)return;let t=Re[T.step],e=Tt;e.kind==="tap"?e.moved<14&&t&&t.tap&&t.tap(e.tapId):t&&t.up&&t.up(i.clientX,i.clientY),Tt=null}Yo.addEventListener("pointerup",tg);Yo.addEventListener("pointercancel",tg);var w0=performance.now(),Sf=0;var Ri={n:0,sum:0,max:0,slow:0},lu=Je("div","perf",Ci,"");lu.style.display=gr?"block":"none";var xn={t0:0,n:0,max:0,prev:0};function GS(i){if(!gr)return;if(xn.prev&&(xn.max=Math.max(xn.max,i-xn.prev)),xn.prev=i,!xn.t0){xn.t0=i,xn.n=0;return}xn.n++;let t=i-xn.t0;if(t<1e3)return;let e=Math.round(xn.n*1e3/t),n=Math.round(xn.max);lu.textContent=e+" fps \xB7 "+nt("\u6700\u5361")+" "+n+"ms",lu.className="perf"+(e<30||n>80?" bad":e<50||n>40?" mid":""),xn.t0=i,xn.n=0,xn.max=0}function eg(i){requestAnimationFrame(eg);let t=performance.now();GS(i);let e=Math.min(.05,(i-w0)/1e3)*lS;if(w0=i,T.paused){cn.render(Dt,Tn);return}if(Sf+=e,Tt&&Tt.px!=null&&Tt.kind!=="tap"&&Tt.kind!=="x"){let n=Re[T.step];n&&n.move&&n.move(Tt.px,Tt.py,e)}for(let n=Wh.length-1;n>=0;n--){let s=Wh[n];s.t+=e;let r=Math.min(1,s.t/s.d);s.fn(r),r>=1&&(Wh.splice(n,1),s.done&&s.done())}(T.step==="batter"||T.step==="mix")&&Os(),DS(e),LS(e),IS(e,Sf),gf+=e,ru&&gf>.066&&(ru=0,gf=0,Lr.needsUpdate=!0),(T.step==="result"||T.step==="title")&&(Er+=e*.25),T.step==="result"&&Math.random()<e*2.5&&ou(ge.position.clone().add(new A(lt(-.5,.5),.15,lt(-.4,.4))),.9),T.step==="title"&&Math.random()<e*3&&ou(new A(lt(-1.5,1.5),Yt+.1,lt(-.8,.6)),1.3),ks.visible=!!T.tool&&(T.step==="sauce"||T.step==="top"),ks.visible&&(ks.material.opacity=.6+.3*Math.sin(Sf*5)),qh>0&&(qh-=e,qh<=0&&(Rf.className="toast")),TS(e),pS(e),wS(),Rr.place();{let n=performance.now()-t;Ri.n++,Ri.sum+=n,Ri.max=Math.max(Ri.max,n),n>8&&Ri.slow++}cn.render(Dt,Tn)}function VS(){{let t=Be(hu(.1,.1,()=>0),Jo);t.visible=!1,Dt.add(t)}let i=[];Dt.traverse(t=>{t.visible||(i.push(t),t.visible=!0)});try{cn.compile(Dt,Tn);let t=new Set;Dt.traverse(e=>{(e.material?Array.isArray(e.material)?e.material:[e.material]:[]).forEach(s=>["map","bumpMap","roughnessMap","normalMap","alphaMap","emissiveMap"].forEach(r=>{let o=s[r];o&&!t.has(o)&&(t.add(o),cn.initTexture(o))}))}),cn.render(Dt,Tn)}catch{}i.forEach(t=>t.visible=!1)}var Rr=d0({el:Je,ov:bn,SV:Qe,save:I0,imgs:f0,hud:tu,start:If,backdrop(){Nl(),T.step="title",jo("title"),qi("title"),tu.style.display=Il.style.display="none",Er=0},photo(){let i=Hf(640),t=document.createElement("canvas");t.width=360,t.height=270;let e=i.height*.8,n=e*4/3;return t.getContext("2d").drawImage(i,(i.width-n)/2,i.height-e,n,e,0,0,360,270),t.toDataURL("image/jpeg",.85)},pay(i){_r&&_r.pay&&_r.pay(i)}});BS();au();Os();VS();requestAnimationFrame(eg);window.__okfOK=!0;window.__okf={get step(){return T.step},get G(){return T},pos(i){let t={flour:Jn.position.clone().setY(.25),pitcher:ko.clone().setY(.3),egg:Xs.position.clone().setY(.1),bowl:(T.step==="pour"?Ie.position:oe).clone().setY(.3),pork:Un.position.clone().setY(.12),lid:Al.clone().setY(.1)};if(i.startsWith("mix:"))return Ue(Uo[i.slice(4)].clone().setY(.15));if(i.startsWith("tool:"))return Ue(Qn[i.slice(5)].userData.home.clone().setY(.25));if(i==="zone")return Ue(sa.position);if(i==="dough"){let e=T.flip?ge.position.clone():(()=>{let n=De();return new A(n.cx,Yt,n.cz)})();return Ue(e.setY(Yt+.05))}return t[i]?Ue(t[i]):null},stats(){return Object.assign(De(),{b1:us(xi),b2:us(Vi),round:kf()})},fast(i){T.heat=i},prof(i){let t={avg:+(Ri.sum/Math.max(1,Ri.n)).toFixed(2),max:+Ri.max.toFixed(1),slow:Ri.slow,n:Ri.n};return i&&Object.assign(Ri,{n:0,sum:0,max:0,slow:0}),t},_dbg:{bowlScale:i=>Ie.scale.setScalar(i),F:Ae,get Fmin(){return Ye},get fluff(){return Bs},maxY:()=>{let i=fr.attributes.position.array,t=0;for(let e=1;e<i.length;e+=3)t=Math.min(t,i[e]);return t},doughStats:De,fold:()=>Re.flip.fold(),flip:i=>Re.flip.doFlip(i),show:()=>{je.visible=!0,wr()},go:i=>Re[i].enter(),hit:(i,t)=>{let e=U0(i,t,Nf.filter(n=>n.visible&&n.parent&&n.parent.visible!==!1));return e?[F0(e.object),e.object.type,e.object.name,e.distance]:null},bowl:()=>({p:Ie.position.toArray(),r:Ie.rotation.x,poured:T.poured,vol0:T.vol0}),maxF:()=>Ae.reduce((i,t)=>Math.max(i,t),0)},top(){let i=[];return Dt.traverse(t=>{if(t.isMesh&&t.visible){let e=t,n=!0;for(;e;)e.visible||(n=!1),e=e.parent;if(!n)return;let s=(t.geometry.index?t.geometry.index.count:t.geometry.attributes.position.count)/3;i.push([t.geometry.type+(t.isInstancedMesh?"*"+t.count:""),Math.round(t.isInstancedMesh?s*t.count:s)])}}),i.sort((t,e)=>e[1]-t[1]).slice(0,15)},info(){let i=0,t=cn.info.render.calls;return Dt.traverse(e=>{if(e.isMesh){let n=e,s=!0;for(;n;)n.visible||(s=!1),n=n.parent;if(!s)return;let r=(e.geometry.index?e.geometry.index.count:e.geometry.attributes.position.count)/3;i+=e.isInstancedMesh?r*e.count:r}}),{tri:Math.round(i),calls:t}}};})();
