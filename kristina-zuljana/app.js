(()=>{var Lc=0,qo=1,Dc=2;var Fs=1,Nc=2,Qi=3,ii=0,Ee=1,Ge=2,yi=0,ji=1,Os=2,Yo=3,Zo=4,Uc=5;var Mi=100,Fc=101,Oc=102,Bc=103,zc=104,kc=200,Gc=201,Vc=202,Hc=203,Jo=204,$o=205,Wc=206,Xc=207,qc=208,Yc=209,Zc=210,Jc=211,$c=212,Kc=213,Qc=214,Nr=0,Ur=1,Fr=2,Wi=3,Or=4,Br=5,zr=6,kr=7,Ko=0,jc=1,th=2,Cn=0,Qo=1,jo=2,tl=3,el=4,nl=5,il=6,sl=7;var rl=300,Vn=301,si=302,Bs=303,zs=304,Xi=1e3,Sn=1001,Gr=1002,oe=1003,da=1004;var al=1005;var Fe=1006,eh=1007;var Si=1008;var Je=1009,ol=1010,ll=1011,ts=1012,fa=1013,mn=1014,$e=1015,gn=1016,pa=1017,ma=1018,bi=1020,cl=35902,hl=35899,ul=1021,dl=1022,_n=1023,En=1026,In=1027,ga=1028,_a=1029,ri=1030,xa=1031;var va=1033,ks=33776,Gs=33777,Vs=33778,Hs=33779,ya=35840,Ma=35841,Sa=35842,ba=35843,Ta=36196,Ea=37492,Aa=37496,wa=37488,Ra=37489,Ws=37490,Ca=37491,Ia=37808,Pa=37809,La=37810,Da=37811,Na=37812,Ua=37813,Fa=37814,Oa=37815,Ba=37816,za=37817,ka=37818,Ga=37819,Va=37820,Ha=37821,Wa=36492,Xa=36494,qa=36495,Ya=36283,Za=36284,Xs=36285,Ja=36286;var fs=2300,Vr=2301,Pr=2302,zo=2303,ko=2400,Go=2401,Vo=2402;var nh=3200;var fl=0,ih=1,Hn="",qe="srgb",gi="srgb-linear",ps="linear",Jt="srgb";var Lr=7680;var sh=519,rh=512,ah=513,oh=514,pl=515,lh=516,ch=517,ml=518,gl=519,hh=35044;var _l="300 es",sn=2e3,ms=2001;function yu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Mu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Mu.Float16Array=Float16Array);function Su(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uh(){let i=qi("canvas");return i.style.display="block",i}var ic={},Yi=null;function xl(...i){let t="THREE."+i.shift();Yi?Yi("log",t,...i):console.log(t,...i)}function dh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pt(...i){i=dh(i);let t="THREE."+i.shift();if(Yi)Yi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ct(...i){i=dh(i);let t="THREE."+i.shift();if(Yi)Yi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function bn(...i){let t=i.join(" ");t in ic||(ic[t]=!0,Pt(...i))}function fh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ph={[Nr]:Nr,[Fr]:zr,[Or]:Or,[Wi]:Br,[Ur]:Ur,[zr]:Fr,[kr]:kr,[Br]:Wi},An=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var go=Math.PI/180,Hr=180/Math.PI;function qs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[i&255]+Ce[i>>8&255]+Ce[i>>16&255]+Ce[i>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function bu(i,t){return(i%t+t)%t}function _o(i,t,e){return(1-e)*i+e*t}function $a(i){return Math.pow(2,Math.floor(Math.log2(i)))}function vl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Eu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],m=r[a+1],_=r[a+2],M=r[a+3];if(d!==M||l!==h||c!==m||u!==_){let g=l*h+c*m+u*_+d*M;g<0&&(h=-h,m=-m,_=-_,M=-M,g=-g);let p=1-o;if(g<.9995){let y=Math.acos(g),R=Math.sin(y);p=Math.sin(p*y)/R,o=Math.sin(o*y)/R,l=l*p+h*o,c=c*p+m*o,u=u*p+_*o,d=d*p+M*o}else{l=l*p+h*o,c=c*p+m*o,u=u*p+_*o,d=d*p+M*o;let y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+u*d+l*m-c*h,t[e+1]=l*_+u*h+c*d-o*m,t[e+2]=c*_+u*m+o*h-l*d,t[e+3]=u*_-o*d-l*h-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*m*_,this._y=c*m*d-h*u*_,this._z=c*u*_+h*m*d,this._w=c*u*d-h*m*_;break;case"YXZ":this._x=h*u*d+c*m*_,this._y=c*m*d-h*u*_,this._z=c*u*_-h*m*d,this._w=c*u*d+h*m*_;break;case"ZXY":this._x=h*u*d-c*m*_,this._y=c*m*d+h*u*_,this._z=c*u*_+h*m*d,this._w=c*u*d-h*m*_;break;case"ZYX":this._x=h*u*d-c*m*_,this._y=c*m*d+h*u*_,this._z=c*u*_-h*m*d,this._w=c*u*d+h*m*_;break;case"YZX":this._x=h*u*d+c*m*_,this._y=c*m*d+h*u*_,this._z=c*u*_-h*m*d,this._w=c*u*d-h*m*_;break;case"XZY":this._x=h*u*d-c*m*_,this._y=c*m*d-h*u*_,this._z=c*u*_+h*m*d,this._w=c*u*d+h*m*_;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xo.copy(this).projectOnVector(t),this.sub(xo)}reflect(t){return this.sub(xo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xo=new F,sc=new ke,Lt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],m=n[5],_=n[8],M=s[0],g=s[3],p=s[6],y=s[1],R=s[4],T=s[7],A=s[2],b=s[5],f=s[8];return r[0]=a*M+o*y+l*A,r[3]=a*g+o*R+l*b,r[6]=a*p+o*T+l*f,r[1]=c*M+u*y+d*A,r[4]=c*g+u*R+d*b,r[7]=c*p+u*T+d*f,r[2]=h*M+m*y+_*A,r[5]=h*g+m*R+_*b,r[8]=h*p+m*T+_*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,m=c*r-a*l,_=e*d+n*h+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=d*M,t[1]=(s*c-u*n)*M,t[2]=(o*n-s*a)*M,t[3]=h*M,t[4]=(u*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=m*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vo.makeScale(t,e)),this}rotate(t){return bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vo.makeRotation(-t)),this}translate(t,e){return bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vo=new Lt,rc=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ac=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Au(){let i={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Jt&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Jt&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?ps:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gi]:{primaries:t,whitePoint:n,transfer:ps,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:Jt,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var Wt=Au();function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ri,Wr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ri===void 0&&(Ri=qi("canvas")),Ri.width=t.width,Ri.height=t.height;let s=Ri.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ri}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wu=0,Zi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yo(s[a].image)):r.push(yo(s[a]))}else r=yo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function yo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}var Ru=0,Mo=new F,Oe=class i extends An{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Sn,s=Sn,r=Fe,a=Si,o=_n,l=Je,c=i.DEFAULT_ANISOTROPY,u=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=qs(),this.name="",this.source=new Zi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mo).x}get height(){return this.source.getSize(Mo).y}get depth(){return this.source.getSize(Mo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Pt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case Sn:t.x=t.x<0?0:1;break;case Gr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case Sn:t.y=t.y<0?0:1;break;case Gr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=rl;Oe.DEFAULT_ANISOTROPY=1;var ne=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Xt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],m=l[5],_=l[9],M=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+M)<.1&&Math.abs(_+g)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,T=(m+1)/2,A=(p+1)/2,b=(u+h)/4,f=(d+M)/4,S=(_+g)/4;return R>T&&R>A?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=b/n,r=f/n):T>A?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=b/s,r=S/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=f/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-_)*(g-_)+(d-M)*(d-M)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(g-_)/y,this.y=(d-M)/y,this.z=(h-u)/y,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xr=class extends An{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Oe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ye=class extends Xr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},gs=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=oe,this.minFilter=oe,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qr=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=oe,this.minFilter=oe,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $t=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,d,h,m,_,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,d,h,m,_,M,g)}set(t,e,n,s,r,a,o,l,c,u,d,h,m,_,M,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=m,p[7]=_,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ci.setFromMatrixColumn(t,0).length(),r=1/Ci.setFromMatrixColumn(t,1).length(),a=1/Ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,m=a*d,_=o*u,M=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=m+_*c,e[5]=h-M*c,e[9]=-o*l,e[2]=M-h*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,m=l*d,_=c*u,M=c*d;e[0]=h+M*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=m*o-_,e[6]=M+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,m=l*d,_=c*u,M=c*d;e[0]=h-M*o,e[4]=-a*d,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*u,e[9]=M-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,m=a*d,_=o*u,M=o*d;e[0]=l*u,e[4]=_*c-m,e[8]=h*c+M,e[1]=l*d,e[5]=M*c+h,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,m=a*c,_=o*l,M=o*c;e[0]=l*u,e[4]=M-h*d,e[8]=_*d+m,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*d+_,e[10]=h-M*d}else if(t.order==="XZY"){let h=a*l,m=a*c,_=o*l,M=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+M,e[5]=a*u,e[9]=m*d-_,e[2]=_*d-m,e[6]=o*u,e[10]=M*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cu,t,Iu)}lookAt(t,e,n){let s=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),Yn.crossVectors(n,We),Yn.lengthSq()===0&&(Math.abs(n.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),Yn.crossVectors(n,We)),Yn.normalize(),ir.crossVectors(We,Yn),s[0]=Yn.x,s[4]=ir.x,s[8]=We.x,s[1]=Yn.y,s[5]=ir.y,s[9]=We.y,s[2]=Yn.z,s[6]=ir.z,s[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],m=n[13],_=n[2],M=n[6],g=n[10],p=n[14],y=n[3],R=n[7],T=n[11],A=n[15],b=s[0],f=s[4],S=s[8],I=s[12],w=s[1],N=s[5],U=s[9],L=s[13],z=s[2],H=s[6],J=s[10],V=s[14],K=s[3],W=s[7],Q=s[11],gt=s[15];return r[0]=a*b+o*w+l*z+c*K,r[4]=a*f+o*N+l*H+c*W,r[8]=a*S+o*U+l*J+c*Q,r[12]=a*I+o*L+l*V+c*gt,r[1]=u*b+d*w+h*z+m*K,r[5]=u*f+d*N+h*H+m*W,r[9]=u*S+d*U+h*J+m*Q,r[13]=u*I+d*L+h*V+m*gt,r[2]=_*b+M*w+g*z+p*K,r[6]=_*f+M*N+g*H+p*W,r[10]=_*S+M*U+g*J+p*Q,r[14]=_*I+M*L+g*V+p*gt,r[3]=y*b+R*w+T*z+A*K,r[7]=y*f+R*N+T*H+A*W,r[11]=y*S+R*U+T*J+A*Q,r[15]=y*I+R*L+T*V+A*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],m=t[14],_=t[3],M=t[7],g=t[11],p=t[15],y=l*m-c*h,R=o*m-c*d,T=o*h-l*d,A=a*m-c*u,b=a*h-l*u,f=a*d-o*u;return e*(M*y-g*R+p*T)-n*(_*y-g*A+p*b)+s*(_*R-M*A+p*f)-r*(_*T-M*b+g*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],m=t[11],_=t[12],M=t[13],g=t[14],p=t[15],y=e*o-n*a,R=e*l-s*a,T=e*c-r*a,A=n*l-s*o,b=n*c-r*o,f=s*c-r*l,S=u*M-d*_,I=u*g-h*_,w=u*p-m*_,N=d*g-h*M,U=d*p-m*M,L=h*p-m*g,z=y*L-R*U+T*N+A*w-b*I+f*S;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/z;return t[0]=(o*L-l*U+c*N)*H,t[1]=(s*U-n*L-r*N)*H,t[2]=(M*f-g*b+p*A)*H,t[3]=(h*b-d*f-m*A)*H,t[4]=(l*w-a*L-c*I)*H,t[5]=(e*L-s*w+r*I)*H,t[6]=(g*T-_*f-p*R)*H,t[7]=(u*f-h*T+m*R)*H,t[8]=(a*U-o*w+c*S)*H,t[9]=(n*w-e*U-r*S)*H,t[10]=(_*b-M*T+p*y)*H,t[11]=(d*T-u*b-m*y)*H,t[12]=(o*I-a*N-l*S)*H,t[13]=(e*N-n*I+s*S)*H,t[14]=(M*R-_*A-g*y)*H,t[15]=(u*A-d*R+h*y)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,m=r*u,_=r*d,M=a*u,g=a*d,p=o*d,y=l*c,R=l*u,T=l*d,A=n.x,b=n.y,f=n.z;return s[0]=(1-(M+p))*A,s[1]=(m+T)*A,s[2]=(_-R)*A,s[3]=0,s[4]=(m-T)*b,s[5]=(1-(h+p))*b,s[6]=(g+y)*b,s[7]=0,s[8]=(_+R)*f,s[9]=(g-y)*f,s[10]=(1-(h+M))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ci.set(s[0],s[1],s[2]).length(),o=Ci.set(s[4],s[5],s[6]).length(),l=Ci.set(s[8],s[9],s[10]).length();r<0&&(a=-a),cn.copy(this);let c=1/a,u=1/o,d=1/l;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=u,cn.elements[5]*=u,cn.elements[6]*=u,cn.elements[8]*=d,cn.elements[9]*=d,cn.elements[10]*=d,e.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=sn,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),m=(n+s)/(n-s),_,M;if(l)_=r/(a-r),M=a*r/(a-r);else if(o===sn)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===ms)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=sn,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),m=-(n+s)/(n-s),_,M;if(l)_=1/(a-r),M=a/(a-r);else if(o===sn)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===ms)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ci=new F,cn=new $t,Cu=new F(0,0,0),Iu=new F(1,1,1),Yn=new F,ir=new F,We=new F,oc=new $t,lc=new ke,Kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lc.setFromEuler(this),this.setFromQuaternion(lc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var _s=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pu=0,cc=new F,Ii=new ke,Dn=new $t,sr=new F,os=new F,Lu=new F,Du=new ke,hc=new F(1,0,0),uc=new F(0,1,0),dc=new F(0,0,1),fc={type:"added"},Nu={type:"removed"},Pi={type:"childadded",child:null},So={type:"childremoved",child:null},bo=!0,To=!0,pn=class i extends An{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Kn,n=new ke,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Lt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=bo,this.matrixWorldAutoUpdate=To,this.matrixWorldNeedsUpdate=!1,this.layers=new _s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(hc,t)}rotateY(t){return this.rotateOnAxis(uc,t)}rotateZ(t){return this.rotateOnAxis(dc,t)}translateOnAxis(t,e){return cc.copy(t).applyQuaternion(this.quaternion),this.position.add(cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hc,t)}translateY(t){return this.translateOnAxis(uc,t)}translateZ(t){return this.translateOnAxis(dc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sr.copy(t):sr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(os,sr,this.up):Dn.lookAt(sr,os,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(Dn),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ct("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fc),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nu),So.child=t,this.dispatchEvent(So),So.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fc),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,t,Lu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,Du,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),To}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),To=t}};pn.DEFAULT_UP=new F(0,1,0);var Tn=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uu={type:"move"},Ji=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),p=this._getHandJoint(c,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,_=.005;c.inputState.pinching&&h>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Uu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},ui={h:0,s:0,l:0};function Eo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Wt.workingColorSpace){if(t=bu(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Eo(a,r,t+1/3),this.g=Eo(a,r,t),this.b=Eo(a,r,t-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&Pt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Pt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=mh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return Wt.workingToColorSpace(Ie.copy(this),t),Math.round(Xt(Ie.r*255,0,255))*65536+Math.round(Xt(Ie.g*255,0,255))*256+Math.round(Xt(Ie.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.workingToColorSpace(Ie.copy(this),e);let n=Ie.r,s=Ie.g,r=Ie.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Wt.workingColorSpace){return Wt.workingToColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=qe){Wt.workingToColorSpace(Ie.copy(this),t);let e=Ie.r,n=Ie.g,s=Ie.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hn),this.setHSL(hn.h+t,hn.s+e,hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hn),t.getHSL(ui),hn.s===0&&(hn.h=ui.h),ui.s===0&&(ui.h=hn.h);let n=_o(hn.h,ui.h,e),s=_o(hn.s,ui.s,e),r=_o(hn.l,ui.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ie=new kt;kt.NAMES=mh;var xs=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},un=new F,Nn=new F,Ao=new F,Un=new F,Li=new F,Di=new F,pc=new F,wo=new F,Ro=new F,Co=new F,Io=new ne,Po=new ne,Lo=new ne,vs=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),un.subVectors(t,e),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){un.subVectors(s,e),Nn.subVectors(n,e),Ao.subVectors(t,e);let a=un.dot(un),o=un.dot(Nn),l=un.dot(Ao),c=Nn.dot(Nn),u=Nn.dot(Ao),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,m=(c*l-o*u)*h,_=(a*u-o*l)*h;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(a,Un.y),l.addScaledVector(o,Un.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Io.setScalar(0),Po.setScalar(0),Lo.setScalar(0),Io.fromBufferAttribute(t,e),Po.fromBufferAttribute(t,n),Lo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Io,r.x),a.addScaledVector(Po,r.y),a.addScaledVector(Lo,r.z),a}static isFrontFacing(t,e,n,s){return un.subVectors(n,e),Nn.subVectors(t,e),un.cross(Nn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),un.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Li.subVectors(s,n),Di.subVectors(r,n),wo.subVectors(t,n);let l=Li.dot(wo),c=Di.dot(wo);if(l<=0&&c<=0)return e.copy(n);Ro.subVectors(t,s);let u=Li.dot(Ro),d=Di.dot(Ro);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Li,a);Co.subVectors(t,r);let m=Li.dot(Co),_=Di.dot(Co);if(_>=0&&m<=_)return e.copy(r);let M=m*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Di,o);let g=u*_-m*d;if(g<=0&&d-u>=0&&m-_>=0)return pc.subVectors(r,s),o=(d-u)/(d-u+(m-_)),e.copy(s).addScaledVector(pc,o);let p=1/(g+M+h);return a=M*p,o=h*p,e.copy(n).addScaledVector(Li,a).addScaledVector(Di,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)),rr.applyMatrix4(t.matrixWorld),this.union(rr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ls),ar.subVectors(this.max,ls),Ni.subVectors(t.a,ls),Ui.subVectors(t.b,ls),Fi.subVectors(t.c,ls),!Do(Fu,Ni,Ui,Fi,ar)))return!1;Zn.subVectors(Ui,Ni),Jn.subVectors(Fi,Ui),di.subVectors(Ni,Fi);let e=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-di.z,di.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,di.z,0,-di.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-di.y,di.x,0];return Do(e,Ni,Ui,Fi,ar)?(or.crossVectors(Zn,Jn),e=[or.x,or.y,or.z],Do(e,Ni,Ui,Fi,ar)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fn=[new F,new F,new F,new F,new F,new F,new F,new F],dn=new F,rr=new wn,Ni=new F,Ui=new F,Fi=new F,Zn=new F,Jn=new F,di=new F,ls=new F,ar=new F,or=new F,fi=new F,Fu=[1,0,0,0,1,0,0,0,1];function Do(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fi.fromArray(i,r);let o=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),l=t.dot(fi),c=e.dot(fi),u=n.dot(fi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var fe=new F,lr=new Bt,Ou=0,Ue=class extends An{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ou++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hh,this.updateRanges=[],this.gpuType=$e,this.version=0,this._normalizationScale=t!==void 0?vl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lr.fromBufferAttribute(this,e),lr.applyMatrix3(t),this.setXY(e,lr.x,lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix3(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix4(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyNormalMatrix(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.transformDirection(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Eu(t,this.array)}};var ys=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ms=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bu=new wn,cs=new F,No=new F,zn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);let e=cs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(cs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(No.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(No)),this.expandByPoint(cs.copy(t.center).sub(No))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zu=0,nn=new $t,Uo=new pn,Oi=new F,Xe=new wn,hs=new wn,yn=new F,cr=new F,hr=new F,_e=class i extends An{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yu(t)?Ms:ys)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Lt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return Uo.lookAt(t),Uo.updateMatrix(),this.applyMatrix4(Uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xe.setFromBufferAttribute(r),this.morphTargetsRelative?(cr.addVectors(this.boundingBox.min,Xe.min),hr.addVectors(this.boundingBox.max,Xe.max),this.boundingBox.expandByPoint(cr),this.boundingBox.expandByPoint(hr)):(this.boundingBox.expandByPoint(Xe.min),this.boundingBox.expandByPoint(Xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Xe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];hs.setFromBufferAttribute(o),this.morphTargetsRelative?(cr.addVectors(Xe.min,hs.min),hr.addVectors(Xe.max,hs.max),Xe.expandByPoint(cr),Xe.expandByPoint(hr)):(Xe.expandByPoint(hs.min),Xe.expandByPoint(hs.max))}Xe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(yn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)yn.fromBufferAttribute(o,c),l&&(Oi.fromBufferAttribute(t,c),yn.add(Oi)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new F,l[I]=new F;let u=new F,d=new F,h=new F,m=new Bt,_=new Bt,M=new Bt,g=new F,p=new F;function y(I,w,N){c[I]=c[w]=c[N]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,w),h.fromBufferAttribute(n,N),m.fromBufferAttribute(r,I),_.fromBufferAttribute(r,w),M.fromBufferAttribute(r,N),d.sub(u),h.sub(u),_.sub(m),M.sub(m);let U=1/(_.x*M.y-M.x*_.y);isFinite(U)&&(g.copy(d).multiplyScalar(M.y).addScaledVector(h,-_.y).multiplyScalar(U),p.copy(h).multiplyScalar(_.x).addScaledVector(d,-M.x).multiplyScalar(U),o[I].add(g),o[w].add(g),o[N].add(g),l[I].add(p),l[w].add(p),l[N].add(p))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let I=0,w=R.length;I<w;++I){let N=R[I],U=N.start,L=N.count;for(let z=U,H=Math.min(t.count,U+L);z<H;z+=3)y(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let T=new F,A=new F,b=new F,f=new F;function S(I){b.fromBufferAttribute(s,I),f.copy(b);let w=o[I];T.copy(w),T.sub(b.multiplyScalar(b.dot(w))).normalize(),T.lengthSq()===0&&(Math.abs(f.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(f,T).normalize()),A.crossVectors(f,w);let U=A.dot(l[I])<0?-1:1;a.setXYZW(I,T.x,T.y,T.z,U)}for(let I=0,w=n.count;I<w;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,d=new F;if(t)for(let h=0,m=t.count;h<m;h+=3){let _=t.getX(h+0),M=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,m=e.count;h<m;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),m=0,_=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?m=l[M]*o.data.stride+o.offset:m=l[M]*u;for(let p=0;p<u;p++)h[_++]=c[m++]}return new Ue(h,u,d)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],m=t(h,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let m=c[d];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fo=new F,ku=new F,Gu=new Lt,fn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fo.subVectors(n,e).cross(ku.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Fo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gu.getNormalMatrix(t),s=this.coplanarPoint(Fo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Vu=0,Qn=class extends An{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=ji,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jo,this.blendDst=$o,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lr,this.stencilZFail=Lr,this.stencilZPass=Lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Pt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var On=new F,Oo=new F,ur=new F,dr=new F,Ss=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oo.copy(t).add(e).multiplyScalar(.5),ur.copy(e).sub(t).normalize(),dr.copy(this.origin).sub(Oo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ur),o=dr.dot(this.direction),l=-dr.dot(ur),c=dr.lengthSq(),u=Math.abs(1-a*a),d,h,m,_;if(u>0)if(d=a*l-o,h=a*o-l,_=r*u,d>=0)if(h>=-_)if(h<=_){let M=1/u;d*=M,h*=M,m=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h<=-_?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c):h<=_?(d=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Oo).addScaledVector(ur,h),m}intersectSphere(t,e){if(t.radius<0)return null;On.subVectors(t.center,this.origin);let n=On.dot(this.direction),s=On.dot(On)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,m=t.z-a.z,_=e.x-a.x,M=e.y-a.y,g=e.z-a.z,p=n.x-a.x,y=n.y-a.y,R=n.z-a.z,T=Math.abs(l),A=Math.abs(c),b=Math.abs(u),f,S,I,w,N,U,L,z,H,J,V,K;if(T>=A&&T>=b?(I=l,U=d,H=_,K=p,l>=0?(f=c,S=u,w=h,N=m,L=M,z=g,J=y,V=R):(f=u,S=c,w=m,N=h,L=g,z=M,J=R,V=y)):A>=b?(I=c,U=h,H=M,K=y,c>=0?(f=u,S=l,w=m,N=d,L=g,z=_,J=R,V=p):(f=l,S=u,w=d,N=m,L=_,z=g,J=p,V=R)):(I=u,U=m,H=g,K=R,u>=0?(f=l,S=c,w=d,N=h,L=_,z=M,J=p,V=y):(f=c,S=l,w=h,N=d,L=M,z=_,J=y,V=p)),I===0)return null;let W=f/I,Q=S/I,gt=1/I,_t=w-W*U,Gt=N-Q*U,Z=L-W*H,ft=z-Q*H,vt=J-W*K,Et=V-Q*K,pt=vt*ft-Et*Z,Nt=_t*Et-Gt*vt,ue=Z*Gt-ft*_t;if(s){if(pt<0||Nt<0||ue<0)return null}else if((pt<0||Nt<0||ue<0)&&(pt>0||Nt>0||ue>0))return null;let At=pt+Nt+ue;if(At===0)return null;let Kt=gt*(pt*U+Nt*H+ue*K);return(At>0?Kt<0:Kt>0)?null:this.at(Kt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yr=class extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},mc=new $t,pi=new Ss,fr=new zn,gc=new F,pr=new F,mr=new F,gr=new F,_c=new F,xc=new F,vc=new F,_r=new Bt,xr=new Bt,vr=new Bt,Bo=new ne,yr=new ne,yc=new F,Mr=new F,he=class extends pn{constructor(t=new _e,e=new Yr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){yr.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(Bo.fromBufferAttribute(a[c],e),o?yr.addScaledVector(Bo,d):yr.addScaledVector(Bo.sub(n),d))}n.add(yr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(r),pi.copy(t.ray).recast(t.near),!(fr.containsPoint(pi.origin)===!1&&(pi.intersectSphere(fr,gc)===null||pi.origin.distanceToSquared(gc)>(t.far-t.near)**2))&&(mc.copy(r).invert(),pi.copy(t.ray).applyMatrix4(mc),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=h.length;_<M;_++){let g=h[_],p=a[g.materialIndex],y=Math.max(g.start,m.start),R=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let T=y,A=R;T<A;T+=3){let b=o.getX(T),f=o.getX(T+1),S=o.getX(T+2);s=Sr(this,p,t,n,c,u,d,b,f,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let g=_,p=M;g<p;g+=3){let y=o.getX(g),R=o.getX(g+1),T=o.getX(g+2);s=Sr(this,a,t,n,c,u,d,y,R,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=h.length;_<M;_++){let g=h[_],p=a[g.materialIndex],y=Math.max(g.start,m.start),R=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let T=y,A=R;T<A;T+=3){let b=T,f=T+1,S=T+2;s=Sr(this,p,t,n,c,u,d,b,f,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let g=_,p=M;g<p;g+=3){let y=g,R=g+1,T=g+2;s=Sr(this,a,t,n,c,u,d,y,R,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Hu(i,t,e,n,s,r,a,o){let l;if(t.side===Ee?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ii,o),l===null)return null;Mr.copy(o),Mr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Mr);return c<e.near||c>e.far?null:{distance:c,point:Mr.clone(),object:i}}function Sr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,pr),i.getVertexAttribute("position",l,mr),i.getVertexAttribute("position",c,gr);let u=Hu(i,t,e,n,pr,mr,gr,yc);if(u){let d=new F;vs.getBarycoord(yc,pr,mr,gr,d),s&&(i.getVertexAttribute("uv",o,_r),i.getVertexAttribute("uv",l,xr),i.getVertexAttribute("uv",c,vr),u.uv=new Bt().addScaledVector(_r,d.x).addScaledVector(xr,d.y).addScaledVector(vr,d.z)),r&&(i.getVertexAttribute("uv1",o,_r),i.getVertexAttribute("uv1",l,xr),i.getVertexAttribute("uv1",c,vr),u.uv1=new Bt().addScaledVector(_r,d.x).addScaledVector(xr,d.y).addScaledVector(vr,d.z)),a&&(i.getVertexAttribute("normal",o,_c),i.getVertexAttribute("normal",l,xc),i.getVertexAttribute("normal",c,vc),u.normal=new F().addScaledVector(_c,d.x).addScaledVector(xc,d.y).addScaledVector(vc,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new F,materialIndex:0};vs.getNormal(pr,mr,gr,h.normal),u.face=h,u.barycoord=d}return u}var bs=class extends Oe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=oe,u=oe,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ts=class extends Ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bi=new $t,Mc=new $t,br=[],Sc=new wn,Wu=new $t,us=new he,ds=new zn,_i=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),Sc.copy(t.boundingBox).applyMatrix4(Bi),this.boundingBox.union(Sc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),ds.copy(t.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(ds)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(us.geometry=this.geometry,us.material=this.material,us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ds.copy(this.boundingSphere),ds.applyMatrix4(n),t.ray.intersectsSphere(ds)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bi),Mc.multiplyMatrices(n,Bi),us.matrixWorld=Mc,us.raycast(t,br);for(let a=0,o=br.length;a<o;a++){let l=br[a];l.instanceId=r,l.object=this,e.push(l)}br.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bs(new Float32Array(s*this.count),s,this.count,ga,$e));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},mi=new zn,Xu=new Bt(.5,.5),Tr=new F,xi=class{constructor(t=new fn,e=new fn,n=new fn,s=new fn,r=new fn,a=new fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=sn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],m=r[7],_=r[8],M=r[9],g=r[10],p=r[11],y=r[12],R=r[13],T=r[14],A=r[15];if(s[0].setComponents(c-a,m-u,p-_,A-y).normalize(),s[1].setComponents(c+a,m+u,p+_,A+y).normalize(),s[2].setComponents(c+o,m+d,p+M,A+R).normalize(),s[3].setComponents(c-o,m-d,p-M,A-R).normalize(),n)s[4].setComponents(l,h,g,T).normalize(),s[5].setComponents(c-l,m-h,p-g,A-T).normalize();else if(s[4].setComponents(c-l,m-h,p-g,A-T).normalize(),e===sn)s[5].setComponents(c+l,m+h,p+g,A+T).normalize();else if(e===ms)s[5].setComponents(l,h,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(t){mi.center.set(0,0,0);let e=Xu.distanceTo(t.center);return mi.radius=.7071067811865476+e,mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Tr.x=s.normal.x>0?t.max.x:t.min.x,Tr.y=s.normal.y>0?t.max.y:t.min.y,Tr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Tr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bc=new $t,Zr=class i{constructor(){this.coordinateSystem=sn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];bc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xi),n[s].setFromProjectionMatrix(bc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new xi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Jr=class extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Tc=new $t,Ho=new Ss,Er=new zn,Ar=new F,Es=class extends pn{constructor(t=new _e,e=new Jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(s),Er.radius+=r,t.ray.intersectsSphere(Er)===!1)return;Tc.copy(s).invert(),Ho.copy(t.ray).applyMatrix4(Tc);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let _=h,M=m;_<M;_++){let g=c.getX(_);Ar.fromBufferAttribute(d,g),Ec(Ar,g,l,s,t,e,this)}}else{let h=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=h,M=m;_<M;_++)Ar.fromBufferAttribute(d,_),Ec(Ar,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ec(i,t,e,n,s,r,a){let o=Ho.distanceSqToPoint(i);if(o<e){let l=new F;Ho.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var As=class extends Oe{constructor(t=[],e=Vn,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var kn=class extends Oe{constructor(t,e,n=mn,s,r,a,o=oe,l=oe,c,u=En,d=1){if(u!==En&&u!==In)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ws=class extends kn{constructor(t,e=mn,n=Vn,s,r,a=oe,o=oe,l,c=En){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Rs=class extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Rn=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(d,2));function _(M,g,p,y,R,T,A,b,f,S,I){let w=T/f,N=A/S,U=T/2,L=A/2,z=b/2,H=f+1,J=S+1,V=0,K=0,W=new F;for(let Q=0;Q<J;Q++){let gt=Q*N-L;for(let _t=0;_t<H;_t++){let Gt=_t*w-U;W[M]=Gt*y,W[g]=gt*R,W[p]=z,c.push(W.x,W.y,W.z),W[M]=0,W[g]=0,W[p]=b>0?1:-1,u.push(W.x,W.y,W.z),d.push(_t/f),d.push(1-Q/S),V+=1}}for(let Q=0;Q<S;Q++)for(let gt=0;gt<f;gt++){let _t=h+gt+H*Q,Gt=h+gt+H*(Q+1),Z=h+(gt+1)+H*(Q+1),ft=h+(gt+1)+H*Q;l.push(_t,Gt,ft),l.push(Gt,Z,ft),K+=6}o.addGroup(m,K,I),m+=K,h+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Cs=class i extends _e{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=e/2,d=Math.PI/2*t,h=e,m=2*d+h,_=n*2+r,M=s+1,g=new F,p=new F;for(let y=0;y<=_;y++){let R=0,T=0,A=0,b=0;if(y<=n){let I=y/n,w=I*Math.PI/2;T=-u-t*Math.cos(w),A=t*Math.sin(w),b=-t*Math.cos(w),R=I*d}else if(y<=n+r){let I=(y-n)/r;T=-u+I*e,A=t,b=0,R=d+I*h}else{let I=(y-n-r)/n,w=I*Math.PI/2;T=u+t*Math.sin(w),A=t*Math.cos(w),b=t*Math.sin(w),R=d+h+I*d}let f=Math.max(0,Math.min(1,R/m)),S=0;y===0?S=-.5/s:y===_&&(S=.5/s);for(let I=0;I<=s;I++){let w=I/s,N=w*Math.PI*2,U=Math.sin(N),L=Math.cos(N);p.x=-A*L,p.y=T,p.z=A*U,o.push(p.x,p.y,p.z),g.set(-A*L,b,A*U),g.normalize(),l.push(g.x,g.y,g.z),c.push(w+S,f)}if(y>0){let I=(y-1)*M;for(let w=0;w<s;w++){let N=I+w,U=I+w+1,L=y*M+w,z=y*M+w+1;a.push(N,U,L),a.push(U,z,L)}}}this.setIndex(a),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var jn=class i extends _e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],m=[],_=0,M=[],g=n/2,p=0;y(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new Yt(d,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(m,2));function y(){let T=new F,A=new F,b=0,f=(e-t)/n;for(let S=0;S<=r;S++){let I=[],w=S/r,N=w*(e-t)+t;for(let U=0;U<=s;U++){let L=U/s,z=L*l+o,H=Math.sin(z),J=Math.cos(z);A.x=N*H,A.y=-w*n+g,A.z=N*J,d.push(A.x,A.y,A.z),T.set(H,f,J).normalize(),h.push(T.x,T.y,T.z),m.push(L,1-w),I.push(_++)}M.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let w=M[I][S],N=M[I+1][S],U=M[I+1][S+1],L=M[I][S+1];(t>0||I!==0)&&(u.push(w,N,L),b+=3),(e>0||I!==r-1)&&(u.push(N,U,L),b+=3)}c.addGroup(p,b,0),p+=b}function R(T){let A=_,b=new Bt,f=new F,S=0,I=T===!0?t:e,w=T===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,g*w,0),h.push(0,w,0),m.push(.5,.5),_++;let N=_;for(let U=0;U<=s;U++){let z=U/s*l+o,H=Math.cos(z),J=Math.sin(z);f.x=I*J,f.y=g*w,f.z=I*H,d.push(f.x,f.y,f.z),h.push(0,w,0),b.x=H*.5+.5,b.y=J*.5*w+.5,m.push(b.x,b.y),_++}for(let U=0;U<s;U++){let L=A+U,z=N+U;T===!0?u.push(z,z+1,L):u.push(z+1,z,L),S+=3}c.addGroup(p,S,T===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Is=class i extends jn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$r=class i extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let R=new F,T=new F,A=new F;for(let b=0;b<e.length;b+=3)m(e[b+0],R),m(e[b+1],T),m(e[b+2],A),l(R,T,A,y)}function l(y,R,T,A){let b=A+1,f=[];for(let S=0;S<=b;S++){f[S]=[];let I=y.clone().lerp(T,S/b),w=R.clone().lerp(T,S/b),N=b-S;for(let U=0;U<=N;U++)U===0&&S===b?f[S][U]=I:f[S][U]=I.clone().lerp(w,U/N)}for(let S=0;S<b;S++)for(let I=0;I<2*(b-S)-1;I++){let w=Math.floor(I/2);I%2===0?(h(f[S][w+1]),h(f[S+1][w]),h(f[S][w])):(h(f[S][w+1]),h(f[S+1][w+1]),h(f[S+1][w]))}}function c(y){let R=new F;for(let T=0;T<r.length;T+=3)R.x=r[T+0],R.y=r[T+1],R.z=r[T+2],R.normalize().multiplyScalar(y),r[T+0]=R.x,r[T+1]=R.y,r[T+2]=R.z}function u(){let y=new F;for(let R=0;R<r.length;R+=3){y.x=r[R+0],y.y=r[R+1],y.z=r[R+2];let T=g(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;a.push(T,1-A)}_(),d()}function d(){for(let y=0;y<a.length;y+=6){let R=a[y+0],T=a[y+2],A=a[y+4],b=Math.max(R,T,A),f=Math.min(R,T,A);b>.9&&f<.1&&(R<.2&&(a[y+0]+=1),T<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function m(y,R){let T=y*3;R.x=t[T+0],R.y=t[T+1],R.z=t[T+2]}function _(){let y=new F,R=new F,T=new F,A=new F,b=new Bt,f=new Bt,S=new Bt;for(let I=0,w=0;I<r.length;I+=9,w+=6){y.set(r[I+0],r[I+1],r[I+2]),R.set(r[I+3],r[I+4],r[I+5]),T.set(r[I+6],r[I+7],r[I+8]),b.set(a[w+0],a[w+1]),f.set(a[w+2],a[w+3]),S.set(a[w+4],a[w+5]),A.copy(y).add(R).add(T).divideScalar(3);let N=g(A);M(b,w+0,y,N),M(f,w+2,R,N),M(S,w+4,T,N)}}function M(y,R,T,A){A<0&&y.x===1&&(a[R]=y.x-1),T.x===0&&T.z===0&&(a[R]=A/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ps=class i extends $r{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Gn=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,m=[],_=[],M=[],g=[];for(let p=0;p<u;p++){let y=p*h-a;for(let R=0;R<c;R++){let T=R*d-r;_.push(T,-y,0),M.push(0,0,1),g.push(R/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let R=y+c*p,T=y+c*(p+1),A=y+1+c*(p+1),b=y+1+c*p;m.push(R,T,b),m.push(T,A,b)}this.setIndex(m),this.setAttribute("position",new Yt(_,3)),this.setAttribute("normal",new Yt(M,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var vi=class i extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new F,h=new F,m=[],_=[],M=[],g=[];for(let p=0;p<=n;p++){let y=[],R=p/n,T=a+R*o,A=t*Math.cos(T),b=Math.sqrt(t*t-A*A),f=0;p===0&&a===0?f=.5/e:p===n&&l===Math.PI&&(f=-.5/e);for(let S=0;S<=e;S++){let I=S/e,w=s+I*r;d.x=-b*Math.cos(w),d.y=A,d.z=b*Math.sin(w),_.push(d.x,d.y,d.z),h.copy(d).normalize(),M.push(h.x,h.y,h.z),g.push(I+f,1-R),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let R=u[p][y+1],T=u[p][y],A=u[p+1][y],b=u[p+1][y+1];(p!==0||a>0)&&m.push(R,T,b),(p!==n-1||l<Math.PI)&&m.push(T,A,b)}this.setIndex(m),this.setAttribute("position",new Yt(_,3)),this.setAttribute("normal",new Yt(M,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ls=class i extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new F,m=new F,_=new F;for(let M=0;M<=n;M++){let g=a+M/n*o;for(let p=0;p<=s;p++){let y=p/s*r;m.x=(t+e*Math.cos(g))*Math.cos(y),m.y=(t+e*Math.cos(g))*Math.sin(y),m.z=e*Math.sin(g),c.push(m.x,m.y,m.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),_.subVectors(m,h).normalize(),u.push(_.x,_.y,_.z),d.push(p/s),d.push(M/n)}}for(let M=1;M<=n;M++)for(let g=1;g<=s;g++){let p=(s+1)*M+g-1,y=(s+1)*(M-1)+g-1,R=(s+1)*(M-1)+g,T=(s+1)*M+g;l.push(p,y,T),l.push(y,R,T)}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ti(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ac(s))s.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ac(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Pe(i){let t={};for(let e=0;e<i.length;e++){let n=Ti(i[e]);for(let s in n)t[s]=n[s]}return t}function Ac(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}var gh={clone:Ti,merge:Pe},Yu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Te=class extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yu,this.fragmentShader=Zu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ti(t.uniforms),this.uniformsGroups=qu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Kr=class extends Te{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Qr=class extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jr=class extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ti=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ta=class extends ti{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ko,endingEnd:ko}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Go:r=t,o=2*e-n;break;case Vo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Go:a=t,l=2*n-e;break;case Vo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),M=_*_,g=M*_,p=-h*g+2*h*M-h*_,y=(1+h)*g+(-1.5-2*h)*M+(-.5+h)*_+1,R=(-1-m)*g+(1.5+m)*M+.5*_,T=m*g-m*M;for(let A=0;A!==o;++A)r[A]=p*a[u+A]+y*a[c+A]+R*a[l+A]+T*a[d+A];return r}},ea=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},na=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ia=class extends ti{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let _=(n-e)/(s-e),M=1-_;for(let g=0;g!==o;++g)r[g]=a[c+g]*M+a[l+g]*_;return r}let h=o*2,m=t-1;for(let _=0;_!==o;++_){let M=a[c+_],g=a[l+_],p=m*h+_*2,y=d[p],R=d[p+1],T=t*h+_*2,A=u[T],b=u[T+1],f=$u(n,e,y,A,s);r[_]=_h(f,M,R,b,g)}return r}};function _h(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ju(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function $u(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=_h(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ju(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ze=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zi(e,this.TimeBufferType),this.values=zi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zi(t.times,Array),values:zi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),wr(t.settings)&&(n.settings={inTangents:zi(t.settings.inTangents,Array),outTangents:zi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ia(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fs:e=this.InterpolantFactoryMethodDiscrete;break;case Vr:e=this.InterpolantFactoryMethodLinear;break;case Pr:e=this.InterpolantFactoryMethodSmooth;break;case zo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fs;case this.InterpolantFactoryMethodLinear:return Vr;case this.InterpolantFactoryMethodSmooth:return Pr;case this.InterpolantFactoryMethodBezier:return zo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;wr(this.settings)&&(wc(this.settings.inTangents,t),wc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;wr(this.settings)&&(Rc(this.settings.inTangents,t),Rc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ct("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ct("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ct("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ct("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Su(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ct("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,h=d-n,m=d+n;for(let _=0;_!==n;++_){let M=e[d+_];if(M!==e[h+_]||M!==e[m+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let m=0;m!==n;++m)e[h+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,wr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Rc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ze.prototype.ValueTypeName="";Ze.prototype.TimeBufferType=Float32Array;Ze.prototype.ValueBufferType=Float32Array;Ze.prototype.DefaultInterpolation=Vr;var ei=class extends Ze{constructor(t,e,n){super(t,e,n)}};ei.prototype.ValueTypeName="bool";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=fs;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}};sa.prototype.ValueTypeName="color";var ra=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}};ra.prototype.ValueTypeName="number";var aa=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)ke.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ds=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new aa(this.times,this.values,this.getValueSize(),t)}};Ds.prototype.ValueTypeName="quaternion";Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends Ze{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="string";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=fs;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}};oa.prototype.ValueTypeName="vector";var Dr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Cc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Cc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Cc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var la=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let m=c[d],_=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xh=new la,$i=class{constructor(t){this.manager=t!==void 0?t:xh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$i.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki=new WeakMap,ca=class extends $i{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Dr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=ki.get(a);d===void 0&&(d=[],ki.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=qi("img");function l(){u(),e&&e(this);let d=ki.get(this)||[];for(let h=0;h<d.length;h++){let m=d[h];m.onLoad&&m.onLoad(this)}ki.delete(this),r.manager.itemEnd(t)}function c(d){u(),s&&s(d),Dr.remove(`image:${t}`);let h=ki.get(this)||[];for(let m=0;m<h.length;m++){let _=h[m];_.onError&&_.onError(d)}ki.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Dr.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ns=class extends $i{constructor(t){super(t)}load(t,e,n,s){let r=new Oe,a=new ca(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Rr=new F,Cr=new ke,Mn=new F,Us=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Rr,Cr,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rr,Cr,Mn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Rr,Cr,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rr,Cr,Mn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$n=new F,Ic=new Bt,Pc=new Bt,Ne=class extends Us{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($n.x,$n.y).multiplyScalar(-t/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-t/$n.z)}getViewSize(t,e){return this.getViewBounds(t,Ic,Pc),e.subVectors(Pc,Ic)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(go*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ha=class extends Us{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Gi=-90,Vi=1,Ki=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ne(Gi,Vi,t,e);s.layers=this.layers,this.add(s);let r=new Ne(Gi,Vi,t,e);r.layers=this.layers,this.add(r);let a=new Ne(Gi,Vi,t,e);a.layers=this.layers,this.add(a);let o=new Ne(Gi,Vi,t,e);o.layers=this.layers,this.add(o);let l=new Ne(Gi,Vi,t,e);l.layers=this.layers,this.add(l);let c=new Ne(Gi,Vi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ua=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ml="\\[\\]\\.:\\/",Ku=new RegExp("["+Ml+"]","g"),Sl="[^"+Ml+"]",Qu="[^"+Ml.replace("\\.","")+"]",ju=/((?:WC+[\/:])*)/.source.replace("WC",Sl),td=/(WCOD+)?/.source.replace("WCOD",Qu),ed=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sl),nd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sl),id=new RegExp("^"+ju+td+ed+nd+"$"),sd=["material","materials","bones","map"],Ir=["__proto__","constructor","prototype"],Wo=class{constructor(t,e,n){let s=n||ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ku,"")}static parseTrackName(t){let e=id.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ir.includes(n)||Ir.includes(e.objectIndex)||Ir.includes(s)||Ir.includes(r)){Ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ee.Composite=Wo;ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ee.prototype.GetterByBindingType=[ee.prototype._getValue_direct,ee.prototype._getValue_array,ee.prototype._getValue_arrayElement,ee.prototype._getValue_toArray];ee.prototype.SetterByBindingTypeAndVersioning=[[ee.prototype._setValue_direct,ee.prototype._setValue_direct_setNeedsUpdate,ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_array,ee.prototype._setValue_array_setNeedsUpdate,ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_arrayElement,ee.prototype._setValue_arrayElement_setNeedsUpdate,ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_fromArray,ee.prototype._setValue_fromArray_setNeedsUpdate,ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f0=new Float32Array(1);var Xo=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function bl(i,t,e,n){let s=rd(n);switch(e){case ul:return i*t;case ga:return i*t/s.components*s.byteLength;case _a:return i*t/s.components*s.byteLength;case ri:return i*t*2/s.components*s.byteLength;case xa:return i*t*2/s.components*s.byteLength;case dl:return i*t*3/s.components*s.byteLength;case _n:return i*t*4/s.components*s.byteLength;case va:return i*t*4/s.components*s.byteLength;case ks:case Gs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vs:case Hs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:case ba:return Math.max(i,16)*Math.max(t,8)/4;case ya:case Sa:return Math.max(i,8)*Math.max(t,8)/2;case Ta:case Ea:case wa:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ws:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Va:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wa:case Xa:case qa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ya:case Za:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xs:case Ja:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rd(i){switch(i){case Je:case ol:return{byteLength:1,components:1};case ts:case ll:case gn:return{byteLength:2,components:1};case pa:case ma:return{byteLength:2,components:4};case mn:case fa:case $e:return{byteLength:4,components:1};case cl:case hl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function kh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function od(i){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,u,d),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let m=0;for(let _=1;_<h.length;_++){let M=h[m],g=h[_];g.start<=M.start+M.count+1?M.count=Math.max(M.count,g.start+g.count-M.start):(++m,h[m]=g)}h.length=m+1;for(let _=0,M=h.length;_<M;_++){let g=h[_];i.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var ld=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cd=`#ifdef USE_ALPHAHASH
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
#endif`,hd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ud=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,md=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gd=`#ifdef USE_BATCHING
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
#endif`,_d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Md=`#ifdef USE_IRIDESCENCE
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
#endif`,Sd=`#ifdef USE_BUMPMAP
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Id=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pd=`#define PI 3.141592653589793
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
} // validated`,Ld=`vec3 transformedNormal = objectNormal;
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
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Od="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Jd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$d=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,jd=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,tf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rf=`PhysicalMaterial material;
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
#endif`,af=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,of=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,cf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,uf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,df=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ff=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_f=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xf=`#if defined( USE_POINTS_UV )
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
#endif`,vf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sf=`#if defined( USE_MORPHCOLORS )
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
#endif`,bf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tf=`#ifdef USE_MORPHTARGETS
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
#endif`,Ef=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,If=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pf=`#ifdef USE_NORMALMAP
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
#endif`,Lf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Df=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ff=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Of=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yf=`float getShadowMask() {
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
}`,Zf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jf=`#ifdef USE_SKINNING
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
#endif`,$f=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kf=`#ifdef USE_SKINNING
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
#endif`,Qf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ep=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,np=`#ifdef USE_TRANSMISSION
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
#endif`,ip=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cp=`uniform sampler2D t2D;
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
}`,hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,up=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`#include <common>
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
}`,mp=`#if DEPTH_PACKING == 3200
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
}`,gp=`#define DISTANCE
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
}`,_p=`#define DISTANCE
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`uniform float scale;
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
}`,Mp=`uniform vec3 diffuse;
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
}`,Sp=`#include <common>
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
}`,bp=`uniform vec3 diffuse;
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
}`,Tp=`#define LAMBERT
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
}`,Ep=`#define LAMBERT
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
}`,Ap=`#define MATCAP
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
}`,wp=`#define MATCAP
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
}`,Rp=`#define NORMAL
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
}`,Cp=`#define NORMAL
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
}`,Ip=`#define PHONG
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
}`,Pp=`#define PHONG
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
}`,Lp=`#define STANDARD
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
}`,Dp=`#define STANDARD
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
}`,Np=`#define TOON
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
}`,Up=`#define TOON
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
}`,Fp=`uniform float size;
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
}`,Op=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,zp=`uniform vec3 color;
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
}`,kp=`uniform float rotation;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:ld,alphahash_pars_fragment:cd,alphamap_fragment:hd,alphamap_pars_fragment:ud,alphatest_fragment:dd,alphatest_pars_fragment:fd,aomap_fragment:pd,aomap_pars_fragment:md,batching_pars_vertex:gd,batching_vertex:_d,begin_vertex:xd,beginnormal_vertex:vd,bsdfs:yd,iridescence_fragment:Md,bumpmap_pars_fragment:Sd,clipping_planes_fragment:bd,clipping_planes_pars_fragment:Td,clipping_planes_pars_vertex:Ed,clipping_planes_vertex:Ad,color_fragment:wd,color_pars_fragment:Rd,color_pars_vertex:Cd,color_vertex:Id,common:Pd,defaultnormal_vertex:Ld,displacementmap_pars_vertex:Dd,displacementmap_vertex:Nd,emissivemap_fragment:Ud,emissivemap_pars_fragment:Fd,colorspace_fragment:Od,colorspace_pars_fragment:Bd,envmap_fragment:zd,envmap_common_pars_fragment:kd,envmap_pars_fragment:Gd,envmap_pars_vertex:Vd,envmap_physical_pars_fragment:jd,envmap_vertex:Hd,fog_vertex:Wd,fog_pars_vertex:Xd,fog_fragment:qd,fog_pars_fragment:Yd,gradientmap_pars_fragment:Zd,lightmap_pars_fragment:Jd,lights_lambert_fragment:$d,lights_lambert_pars_fragment:Kd,lights_pars_begin:Qd,lights_toon_fragment:tf,lights_toon_pars_fragment:ef,lights_phong_fragment:nf,lights_phong_pars_fragment:sf,lights_physical_fragment:rf,lights_physical_pars_fragment:af,lights_fragment_begin:of,lights_fragment_maps:lf,lights_fragment_end:cf,lightprobes_pars_fragment:hf,logdepthbuf_fragment:uf,logdepthbuf_pars_fragment:df,logdepthbuf_pars_vertex:ff,logdepthbuf_vertex:pf,map_fragment:mf,map_pars_fragment:gf,map_particle_fragment:_f,map_particle_pars_fragment:xf,metalnessmap_fragment:vf,metalnessmap_pars_fragment:yf,morphinstance_vertex:Mf,morphcolor_vertex:Sf,morphnormal_vertex:bf,morphtarget_pars_vertex:Tf,morphtarget_vertex:Ef,normal_fragment_begin:Af,normal_fragment_maps:wf,normal_pars_fragment:Rf,normal_pars_vertex:Cf,normal_vertex:If,normalmap_pars_fragment:Pf,clearcoat_normal_fragment_begin:Lf,clearcoat_normal_fragment_maps:Df,clearcoat_pars_fragment:Nf,iridescence_pars_fragment:Uf,opaque_fragment:Ff,packing:Of,premultiplied_alpha_fragment:Bf,project_vertex:zf,dithering_fragment:kf,dithering_pars_fragment:Gf,roughnessmap_fragment:Vf,roughnessmap_pars_fragment:Hf,shadowmap_pars_fragment:Wf,shadowmap_pars_vertex:Xf,shadowmap_vertex:qf,shadowmask_pars_fragment:Yf,skinbase_vertex:Zf,skinning_pars_vertex:Jf,skinning_vertex:$f,skinnormal_vertex:Kf,specularmap_fragment:Qf,specularmap_pars_fragment:jf,tonemapping_fragment:tp,tonemapping_pars_fragment:ep,transmission_fragment:np,transmission_pars_fragment:ip,uv_pars_fragment:sp,uv_pars_vertex:rp,uv_vertex:ap,worldpos_vertex:op,background_vert:lp,background_frag:cp,backgroundCube_vert:hp,backgroundCube_frag:up,cube_vert:dp,cube_frag:fp,depth_vert:pp,depth_frag:mp,distance_vert:gp,distance_frag:_p,equirect_vert:xp,equirect_frag:vp,linedashed_vert:yp,linedashed_frag:Mp,meshbasic_vert:Sp,meshbasic_frag:bp,meshlambert_vert:Tp,meshlambert_frag:Ep,meshmatcap_vert:Ap,meshmatcap_frag:wp,meshnormal_vert:Rp,meshnormal_frag:Cp,meshphong_vert:Ip,meshphong_frag:Pp,meshphysical_vert:Lp,meshphysical_frag:Dp,meshtoon_vert:Np,meshtoon_frag:Up,points_vert:Fp,points_frag:Op,shadow_vert:Bp,shadow_frag:zp,sprite_vert:kp,sprite_frag:Gp},Js=class extends Ye{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new As(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:Ti(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ee,blending:yi});r.uniforms.tEquirect.value=e;let a=new he(s,r),o=e.minFilter;return e.minFilter===Si&&(e.minFilter=Fe),new Ki(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ja=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ki(1,10,null),this._boxMesh=new he(new Rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Vn||t.mapping===si?(this._cubemapMaterial===null&&(this._cubemapMaterial=yh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function to(i,t,e){return new Js(i,{minFilter:Si,generateMipmaps:t,type:gn,colorSpace:gi,depthBuffer:e})}function ns(i,t,e){return new Te({name:i,uniforms:t,vertexShader:Ot.cube_vert,fragmentShader:e,side:Ee,blending:yi,depthTest:!1,depthWrite:!1})}function vh(i){return ns(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yh(i){return ns(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Vp=256,Mh=256,Hp=512,Al=class{constructor(t){this._cubeMapGenerator=new ja(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max($a(6/r),16),Vp),o=Math.min(2*a,Mh),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=to(a,!1,!1),n.texture.minFilter=Fe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Wp());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Vn||t.mapping===si?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max($a(s),Mh),Hp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=to(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Wp(){return ns("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var dt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},Ln={basic:{uniforms:Pe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Pe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Pe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Pe([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Pe([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new kt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Pe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Pe([dt.points,dt.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Pe([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Pe([dt.common,dt.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Pe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Pe([dt.sprite,dt.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distance:{uniforms:Pe([dt.common,dt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distance_vert,fragmentShader:Ot.distance_frag},shadow:{uniforms:Pe([dt.lights,dt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Ln.physical={uniforms:Pe([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var Ka={r:0,b:0,g:0},Xp=new $t,Gh=new Lt;Gh.set(-1,0,0,0,1,0,0,0,1);function qp(i,t,e,n,s,r){let a=new kt(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,m=new WeakMap,_=null;function M(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let f=b.mapping;(f===Vn||f===si||f===Bs||f===zs)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(A):b=t.get(b)}return b}function g(A){let b=A.background,f=m.get(A);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(A,f));let S=A.backgroundBlurriness;if(f.texture!==b||f.version!==b.pmremVersion||f.blurriness!==S){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;_===null&&(_=new Al(i)),f.renderTarget=_.fromTexture(b,S,f.renderTarget),f.texture!==b&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),b.addEventListener("dispose",f.onTextureDispose),f.texture=b),f.version=b.pmremVersion,f.blurriness=S}return f.renderTarget.texture}function p(A){let b=!1,f=M(A);f===null?R(a,o):f&&f.isColor&&(R(f,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,b){let f=M(b);f&&f.isCubeTexture?(c===void 0&&(c=new he(new Rn(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:Ti(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Ee,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xp.makeRotationFromEuler(b.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gh),c.material.toneMapped=Wt.getTransfer(f.colorSpace)!==Jt,(u!==f||d!==f.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=f,d=f.version,h=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new he(new Gn(2,2),new Te({name:"BackgroundMaterial",uniforms:Ti(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(f.colorSpace)!==Jt,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||d!==f.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=f,d=f.version,h=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function R(A,b){A.getRGB(Ka,yl(i)),e.buffers.color.setClear(Ka.r,Ka.g,Ka.b,b,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,R(a,o)},render:p,addToRenderList:y,dispose:T}}function Yp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(N,U,L,z,H){let J=!1,V=d(N,z,L,U);r!==V&&(r=V,c(r.object)),J=m(N,z,L,H),J&&_(N,z,L,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,T(N,U,L,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function d(N,U,L,z){let H=z.wireframe===!0,J=n[U.id];J===void 0&&(J={},n[U.id]=J);let V=N.isInstancedMesh===!0?N.id:0,K=J[V];K===void 0&&(K={},J[V]=K);let W=K[L.id];W===void 0&&(W={},K[L.id]=W);let Q=W[H];return Q===void 0&&(Q=h(l()),W[H]=Q),Q}function h(N){let U=[],L=[],z=[];for(let H=0;H<e;H++)U[H]=0,L[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:z,object:N,attributes:{},index:null}}function m(N,U,L,z){let H=r.attributes,J=U.attributes,V=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let gt=H[W],_t=J[W];if(_t===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(_t=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(_t=N.instanceColor)),gt===void 0||gt.attribute!==_t||_t&&gt.data!==_t.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function _(N,U,L,z){let H={},J=U.attributes,V=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let gt=J[W];gt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(gt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(gt=N.instanceColor));let _t={};_t.attribute=gt,gt&&gt.data&&(_t.data=gt.data),H[W]=_t,V++}r.attributes=H,r.attributesNum=V,r.index=z}function M(){let N=r.newAttributes;for(let U=0,L=N.length;U<L;U++)N[U]=0}function g(N){p(N,0)}function p(N,U){let L=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;L[N]=1,z[N]===0&&(i.enableVertexAttribArray(N),z[N]=1),H[N]!==U&&(i.vertexAttribDivisor(N,U),H[N]=U)}function y(){let N=r.newAttributes,U=r.enabledAttributes;for(let L=0,z=U.length;L<z;L++)U[L]!==N[L]&&(i.disableVertexAttribArray(L),U[L]=0)}function R(N,U,L,z,H,J,V){V===!0?i.vertexAttribIPointer(N,U,L,H,J):i.vertexAttribPointer(N,U,L,z,H,J)}function T(N,U,L,z){M();let H=z.attributes,J=L.getAttributes(),V=U.defaultAttributeValues;for(let K in J){let W=J[K];if(W.location>=0){let Q=H[K];if(Q===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let gt=Q.normalized,_t=Q.itemSize,Gt=t.get(Q);if(Gt===void 0)continue;let Z=Gt.buffer,ft=Gt.type,vt=Gt.bytesPerElement,Et=ft===i.INT||ft===i.UNSIGNED_INT||Q.gpuType===fa;if(Q.isInterleavedBufferAttribute){let pt=Q.data,Nt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ue=Q.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let At=0;At<W.locationSize;At++)p(W.location+At,pt.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let At=0;At<W.locationSize;At++)g(W.location+At);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let At=0;At<W.locationSize;At++)R(W.location+At,_t/W.locationSize,ft,gt,Nt*vt,(ue+_t/W.locationSize*At)*vt,Et)}else{if(Q.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)p(W.location+pt,Q.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let pt=0;pt<W.locationSize;pt++)g(W.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let pt=0;pt<W.locationSize;pt++)R(W.location+pt,_t/W.locationSize,ft,gt,_t*vt,_t/W.locationSize*pt*vt,Et)}}else if(V!==void 0){let gt=V[K];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(W.location,gt);break;case 3:i.vertexAttrib3fv(W.location,gt);break;case 4:i.vertexAttrib4fv(W.location,gt);break;default:i.vertexAttrib1fv(W.location,gt)}}}}y()}function A(){I();for(let N in n){let U=n[N];for(let L in U){let z=U[L];for(let H in z){let J=z[H];for(let V in J)u(J[V].object),delete J[V];delete z[H]}}delete n[N]}}function b(N){if(n[N.id]===void 0)return;let U=n[N.id];for(let L in U){let z=U[L];for(let H in z){let J=z[H];for(let V in J)u(J[V].object),delete J[V];delete z[H]}}delete n[N.id]}function f(N){for(let U in n){let L=n[U];for(let z in L){let H=L[z];if(H[N.id]===void 0)continue;let J=H[N.id];for(let V in J)u(J[V].object),delete J[V];delete H[N.id]}}}function S(N){for(let U in n){let L=n[U],z=N.isInstancedMesh===!0?N.id:0,H=L[z];if(H!==void 0){for(let J in H){let V=H[J];for(let K in V)u(V[K].object),delete V[K];delete H[J]}delete L[z],Object.keys(L).length===0&&delete n[U]}}}function I(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:f,initAttributes:M,enableAttribute:g,disableUnusedAttributes:y}}function Zp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Jp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==_n&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let S=f===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==Je&&f!==$e&&!S&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Pt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:T,maxSamples:A,samples:b}}function $p(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fn,o=new Lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||n!==0||s;return s=h,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,m){let _=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||_===null||_.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,R=y*4,T=p.clippingState||null;l.value=T,T=u(_,h,R,m);for(let A=0;A!==R;++A)T[A]=e[A];p.clippingState=T,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,m,_){let M=d!==null?d.length:0,g=null;if(M!==0){if(g=l.value,_!==!0||g===null){let p=m+M*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let R=0,T=m;R!==M;++R,T+=4)a.copy(d[R]).applyMatrix4(y,o),a.normal.toArray(g,T),g[T+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var Sh=256,Kp=3,Qp=20,Vh=256,Hh=16,jp=3,tm=new F,em=new kt,eo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ja(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=tm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(em));let g=new Ki(n,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=_,t.background=M,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Sh,$a(t))}_fromTexture(t,e){t.mapping===Vn||t.mapping===si?this._setSize(t.image.length===0?Sh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=to(t,!1,!1),n=Math.log2(t)-Kp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=to(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=nm(),this._integrationMaterial=im());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-jp)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Vh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=sm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function nm(){return ns("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vh}u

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
	`)}function im(){return ns("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hh}},`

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
	`)}function sm(){return ns("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qp}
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
	`)}function rm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===Bs||m===zs)if(t.has(h)){let _=t.get(h).texture;return o(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let M=new Js(_.height);return M.fromEquirectangularTexture(i,h),t.set(h,M),h.addEventListener("dispose",c),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,_=m===Bs||m===zs,M=m===Vn||m===si;if(_||M){let g=e.get(h),p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new eo(i)),g=_?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let y=h.image;return _&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new eo(i)),g=_?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,m){return m===Bs?h.mapping=Vn:m===zs&&(h.mapping=si),h}function l(h){let m=0,_=6;for(let M=0;M<_;M++)h[M]!==void 0&&m++;return m===_}function c(h){let m=h.target;m.removeEventListener("dispose",c);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function am(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&bn("WebGLRenderer: "+n+" extension not supported."),s}}}function om(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let M=r.get(_);M&&(t.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function u(_){let M=_.attributes;for(let g in M)t.update(M[g],i.ARRAY_BUFFER)}function d(_){let M=_.index,g=_.attributes.position,p=0;if(g===void 0)return;let y=M!==null?M.count:g.count-1,R=g.count>=65535?Ms:ys,T=new R(Math.ceil(y/3)*6,1),A=T.array;if(M!==null){let f=M.array;p=M.version;for(let S=0,I=0;S<y;S+=3){let w=f[S+0],N=f[S+1],U=f[S+2];A[I++]=w,A[I++]=N,A[I++]=N,A[I++]=U,A[I++]=U,A[I++]=w}}else{p=g.version;for(let f=0,S=0;f<y;f+=3){let I=f+0,w=f+1,N=f+2;A[S++]=I,A[S++]=w,A[S++]=w,A[S++]=N,A[S++]=N,A[S++]=I}}T.version=p;let b=r.get(_);b&&t.remove(b),r.set(_,T)}function h(_){let M=r.get(_);if(M){let g=_.index;g!==null&&M.version<g.version&&d(_)}else d(_);return r.get(_)}function m(){for(let _ in s){let M=s[_].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:h,dispose:m}}function lm(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),e.update(h,n,1)}function c(d,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,d*a,m),e.update(h,n,m))}function u(d,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,m);let M=0;for(let g=0;g<m;g++)M+=h[g];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function cm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function hm(i,t,e){let n=new WeakMap,s=new ne;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let I=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],R=0;m===!0&&(R=1),_===!0&&(R=2),M===!0&&(R=3);let T=o.attributes.position.count*R,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let b=new Float32Array(T*A*4*d),f=new gs(b,T,A,d);f.type=$e,f.needsUpdate=!0;let S=R*4;for(let w=0;w<d;w++){let N=g[w],U=p[w],L=y[w],z=T*A*4*w;for(let H=0;H<N.count;H++){let J=H*S;m===!0&&(s.fromBufferAttribute(N,H),b[z+J+0]=s.x,b[z+J+1]=s.y,b[z+J+2]=s.z,b[z+J+3]=0),_===!0&&(s.fromBufferAttribute(U,H),b[z+J+4]=s.x,b[z+J+5]=s.y,b[z+J+6]=s.z,b[z+J+7]=0),M===!0&&(s.fromBufferAttribute(L,H),b[z+J+8]=s.x,b[z+J+9]=s.y,b[z+J+10]=s.z,b[z+J+11]=L.itemSize===4?s.w:1)}}h={count:d,texture:f,size:new Bt(T,A)},n.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let M=0;M<c.length;M++)m+=c[M];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function um(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var dm={[Qo]:"LINEAR_TONE_MAPPING",[jo]:"REINHARD_TONE_MAPPING",[tl]:"CINEON_TONE_MAPPING",[el]:"ACES_FILMIC_TONE_MAPPING",[il]:"AGX_TONE_MAPPING",[sl]:"NEUTRAL_TONE_MAPPING",[nl]:"CUSTOM_TONE_MAPPING"};function fm(i,t,e,n,s,r){let a=new Ye(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new _e;u.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let d=new Kr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new he(u,d),m=new ha(-1,1,1,-1,0,1),_=null,M=null,g=!1,p,y=null,R=[],T=!1,A=performance.now();this.setSize=function(b,f){a.setSize(b,f),o!==null&&o.setSize(b,f),l!==null&&l.setSize(b,f);for(let S=0;S<R.length;S++){let I=R[S];I.setSize&&I.setSize(b,f)}},this.setEffects=function(b){R=b,T=R.length>0&&R[0].isRenderPass===!0;let f=a.width,S=a.height;R.length>0&&o===null&&(o=new Ye(f,S,{type:gn,depthBuffer:!1,stencilBuffer:!1}),l=new Ye(f,S,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&R.some(w=>w.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new kn(f,S),r===!0&&(c.format=In,c.type=bi)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let w=0;w<R.length;w++){let N=R[w];N.setSize&&N.setSize(f,S),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(b,f){if(g||b.toneMapping===Cn&&R.length===0)return!1;if(y=f,f!==null){let S=f.width,I=f.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return T===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=Cn,!0},this.hasRenderPass=function(){return T},this.end=function(b){b.toneMapping=p,g=!0;let f=performance.now(),S=(f-A)/1e3;A=f;let I=a,w=o;for(let N=0;N<R.length;N++){let U=R[N];U.enabled!==!1&&(U.render(b,w,I,S),U.needsSwap!==!1&&(I=w,w=w===o?l:o))}if(_!==b.outputColorSpace||M!==b.toneMapping){_=b.outputColorSpace,M=b.toneMapping,d.defines={},Wt.getTransfer(_)===Jt&&(d.defines.SRGB_TRANSFER="");let N=dm[M];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(y),b.render(h,m),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Wh=new Oe,Xh=new kn(1,1),qh=new ws(1),Yh=new gs,Zh=new qr,Jh=new As,bh=[],Th=[],Eh=new Float32Array(16),Ah=new Float32Array(9),wh=new Float32Array(4);function is(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bh[s];if(r===void 0&&(r=new Float32Array(s),bh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function io(i,t){let e=Th[t];e===void 0&&(e=new Int32Array(t),Th[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function pm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2fv(this.addr,t),ve(e,t)}}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;i.uniform3fv(this.addr,t),ve(e,t)}}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4fv(this.addr,t),ve(e,t)}}function xm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;wh.set(n),i.uniformMatrix2fv(this.addr,!1,wh),ve(e,n)}}function vm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Ah.set(n),i.uniformMatrix3fv(this.addr,!1,Ah),ve(e,n)}}function ym(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Eh.set(n),i.uniformMatrix4fv(this.addr,!1,Eh),ve(e,n)}}function Mm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2iv(this.addr,t),ve(e,t)}}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3iv(this.addr,t),ve(e,t)}}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4iv(this.addr,t),ve(e,t)}}function Em(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2uiv(this.addr,t),ve(e,t)}}function wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3uiv(this.addr,t),ve(e,t)}}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4uiv(this.addr,t),ve(e,t)}}function so(i){return i.version===0&&(i.compareFunction=gl,i.needsUpdate=!0),i}function Cm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=so(Xh):r=Wh,e.setTexture2D(t||r,s)}function Im(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zh,s)}function Pm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=so(qh):r=Jh,e.setTextureCube(t||r,s)}function Lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yh,s)}function Dm(i){switch(i){case 5126:return pm;case 35664:return mm;case 35665:return gm;case 35666:return _m;case 35674:return xm;case 35675:return vm;case 35676:return ym;case 5124:case 35670:return Mm;case 35667:case 35671:return Sm;case 35668:case 35672:return bm;case 35669:case 35673:return Tm;case 5125:return Em;case 36294:return Am;case 36295:return wm;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Cm;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return Pm;case 36289:case 36303:case 36311:case 36292:return Lm}}function Nm(i,t){i.uniform1fv(this.addr,t)}function Um(i,t){let e=is(t,this.size,2);i.uniform2fv(this.addr,e)}function Fm(i,t){let e=is(t,this.size,3);i.uniform3fv(this.addr,e)}function Om(i,t){let e=is(t,this.size,4);i.uniform4fv(this.addr,e)}function Bm(i,t){let e=is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zm(i,t){let e=is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function km(i,t){let e=is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Gm(i,t){i.uniform1iv(this.addr,t)}function Vm(i,t){i.uniform2iv(this.addr,t)}function Hm(i,t){i.uniform3iv(this.addr,t)}function Wm(i,t){i.uniform4iv(this.addr,t)}function Xm(i,t){i.uniform1uiv(this.addr,t)}function qm(i,t){i.uniform2uiv(this.addr,t)}function Ym(i,t){i.uniform3uiv(this.addr,t)}function Zm(i,t){i.uniform4uiv(this.addr,t)}function Jm(i,t,e){let n=this.cache,s=t.length,r=io(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=so(Xh):a=Wh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function $m(i,t,e){let n=this.cache,s=t.length,r=io(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zh,r[a])}function Km(i,t,e){let n=this.cache,s=t.length,r=io(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=so(qh):a=Jh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Qm(i,t,e){let n=this.cache,s=t.length,r=io(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yh,r[a])}function jm(i){switch(i){case 5126:return Nm;case 35664:return Um;case 35665:return Fm;case 35666:return Om;case 35674:return Bm;case 35675:return zm;case 35676:return km;case 5124:case 35670:return Gm;case 35667:case 35671:return Vm;case 35668:case 35672:return Hm;case 35669:case 35673:return Wm;case 5125:return Xm;case 36294:return qm;case 36295:return Ym;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return Qm}}var wl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dm(e.type)}},Rl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jm(e.type)}},Cl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Tl=/(\w+)(\])?(\[|\.)?/g;function Rh(i,t){i.seq.push(t),i.map[t.id]=t}function tg(i,t,e){let n=i.name,s=n.length;for(Tl.lastIndex=0;;){let r=Tl.exec(n),a=Tl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rh(e,c===void 0?new wl(o,i,t):new Rl(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Cl(o),Rh(e,d)),e=d}}}var es=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);tg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ch(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var eg=37297,ng=0;function ig(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ih=new Lt;function sg(i){Wt._getMatrix(Ih,Wt.workingColorSpace,i);let t=`mat3( ${Ih.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(i)){case ps:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ph(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ig(i.getShaderSource(t),o)}else return r}function rg(i,t){let e=sg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ag={[Qo]:"Linear",[jo]:"Reinhard",[tl]:"Cineon",[el]:"ACESFilmic",[il]:"AgX",[sl]:"Neutral",[nl]:"Custom"};function og(i,t){let e=ag[t];return e===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qa=new F;function lg(){Wt.getLuminanceCoefficients(Qa);let i=Qa.x.toFixed(4),t=Qa.y.toFixed(4),e=Qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function hg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ug(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Zs(i){return i!==""}function Lh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Dh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(i){return i.replace(dg,fg)}function fg(i,t){let e=Ot[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Il(e)}var pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(i){return i.replace(pg,mg)}function mg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var gg={[Fs]:"SHADOWMAP_TYPE_PCF",[Qi]:"SHADOWMAP_TYPE_VSM"};function _g(i){return gg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xg={[si]:"ENVMAP_MODE_REFRACTION"};function vg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yg={[Ko]:"ENVMAP_BLENDING_MULTIPLY",[jc]:"ENVMAP_BLENDING_MIX",[th]:"ENVMAP_BLENDING_ADD"};function Mg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yg[i.combine]||"ENVMAP_BLENDING_NONE"}function Sg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=_g(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=vg(e),d=Mg(e),h=cg(e),m=hg(r),_=s.createProgram(),M,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Zs).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Zs).join(`
`),g.length>0&&(g+=`
`)):(M=[Uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),g=[Uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Cn?"#define TONE_MAPPING":"",e.toneMapping!==Cn?Ot.tonemapping_pars_fragment:"",e.toneMapping!==Cn?og("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,rg("linearToOutputTexel",e.outputColorSpace),lg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),a=Il(a),a=Lh(a,e),a=Dh(a,e),o=Il(o),o=Lh(o,e),o=Dh(o,e),a=Nh(a),o=Nh(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===_l?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+M+a,R=p+g+o,T=Ch(s,s.VERTEX_SHADER,y),A=Ch(s,s.FRAGMENT_SHADER,R);s.attachShader(_,T),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(w){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(T)||"",L=s.getShaderInfoLog(A)||"",z=N.trim(),H=U.trim(),J=L.trim(),V=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,A);else{let W=Ph(s,T,"vertex"),Q=Ph(s,A,"fragment");Ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+z+`
`+W+`
`+Q)}else z!==""?Pt("WebGLProgram: Program Info Log:",z):(H===""||J==="")&&(K=!1);K&&(w.diagnostics={runnable:V,programLog:z,vertexShader:{log:H,prefix:M},fragmentShader:{log:J,prefix:g}})}s.deleteShader(T),s.deleteShader(A),f=new es(s,_),S=ug(s,_)}let f;this.getUniforms=function(){return f===void 0&&b(this),f};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(_,eg)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ng++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=A,this}var bg=0,Pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ll(t),e.set(t,n)),n}},Ll=class{constructor(t){this.id=bg++,this.code=t,this.usedTimes=0}};function Tg(i){return i===ri||i===Ws||i===Xs}function Eg(i,t,e,n,s,r){let a=new _s,o=new Pl,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return l.add(f),f===0?"uv":`uv${f}`}function _(f,S,I,w,N,U){let L=w.fog,z=N.geometry,H=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?w.environment:null,J=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,V=t.get(f.envMap||H,J),K=h[f.type],W=n.precision;f.precision!==null&&(W=n.getMaxPrecision(f.precision),W!==f.precision&&Pt("WebGLProgram.getParameters:",f.precision,"not supported, using",W,"instead."));let Q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,gt=Q!==void 0?Q.length:0,_t=0;z.morphAttributes.position!==void 0&&(_t=1),z.morphAttributes.normal!==void 0&&(_t=2),z.morphAttributes.color!==void 0&&(_t=3);let Gt,Z,ft,vt;if(K){let ut=Ln[K];Gt=ut.vertexShader,Z=ut.fragmentShader}else{Gt=f.vertexShader,Z=f.fragmentShader;let ut=o.getVertexShaderStage(f),Ft=o.getFragmentShaderStage(f);o.update(f,ut,Ft),ft=ut.id,vt=Ft.id}let Et=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Nt=N.isInstancedMesh===!0,ue=N.isBatchedMesh===!0,At=!!f.map,Kt=!!f.matcap,ie=!!V,Vt=ie&&V.isPMREMTexture===!0,Se=!!f.aoMap,le=!!f.lightMap,Qe=!!f.bumpMap&&f.wireframe===!1,se=!!f.normalMap,an=!!f.displacementMap,be=!!f.emissiveMap,He=!!f.metalnessMap,je=!!f.roughnessMap,tn=f.anisotropy>0,D=f.clearcoat>0,en=f.diffuseRoughness>0,re=f.dispersion>0,ae=f.retroreflectivity>0,rt=f.iridescence>0,me=f.sheen>0,wt=f.transmission>0,Dt=tn&&!!f.anisotropyMap,E=D&&!!f.clearcoatMap,x=D&&!!f.clearcoatNormalMap,O=D&&!!f.clearcoatRoughnessMap,j=en&&!!f.diffuseRoughnessMap,$=rt&&!!f.iridescenceMap,it=rt&&!!f.iridescenceThicknessMap,at=me&&!!f.sheenColorMap,q=me&&!!f.sheenRoughnessMap,Y=!!f.specularMap,st=!!f.specularColorMap,xt=!!f.specularIntensityMap,C=wt&&!!f.transmissionMap,X=wt&&!!f.thicknessMap,tt=!!f.gradientMap,nt=!!f.alphaMap,ct=f.alphaTest>0,ht=!!f.alphaHash,Rt=!!f.extensions,et=Cn;f.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(et=i.toneMapping);let Ut=Vt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,bt={shaderID:K,shaderType:f.type,shaderName:f.name,vertexShader:Gt,fragmentShader:Z,defines:f.defines,customVertexShaderID:ft,customFragmentShaderID:vt,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:W,batching:ue,batchingColor:ue&&N._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&N.instanceColor!==null,instancingMorph:Nt&&N.morphTexture!==null,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:At,matcap:Kt,envMap:ie,envMapMode:ie&&V.mapping,envMapPMREM:Vt,envMapMaxLod:Vt?Ut.length-1:null,envMapSize:Vt?Ut[0].width:null,aoMap:Se,lightMap:le,bumpMap:Qe,normalMap:se,displacementMap:an,emissiveMap:be,normalMapObjectSpace:se&&f.normalMapType===ih,normalMapTangentSpace:se&&f.normalMapType===fl,packedNormalMap:se&&f.normalMapType===fl&&Tg(f.normalMap.format),metalnessMap:He,roughnessMap:je,anisotropy:tn,anisotropyMap:Dt,clearcoat:D,clearcoatMap:E,clearcoatNormalMap:x,clearcoatRoughnessMap:O,diffuseRoughness:en,diffuseRoughnessMap:j,dispersion:re,retroreflection:ae,iridescence:rt,iridescenceMap:$,iridescenceThicknessMap:it,sheen:me,sheenColorMap:at,sheenRoughnessMap:q,specularMap:Y,specularColorMap:st,specularIntensityMap:xt,transmission:wt,transmissionMap:C,thicknessMap:X,gradientMap:tt,opaque:f.transparent===!1&&f.blending===ji&&f.alphaToCoverage===!1,alphaMap:nt,alphaTest:ct,alphaHash:ht,combine:f.combine,mapUv:At&&m(f.map.channel),aoMapUv:Se&&m(f.aoMap.channel),lightMapUv:le&&m(f.lightMap.channel),bumpMapUv:Qe&&m(f.bumpMap.channel),normalMapUv:se&&m(f.normalMap.channel),displacementMapUv:an&&m(f.displacementMap.channel),emissiveMapUv:be&&m(f.emissiveMap.channel),metalnessMapUv:He&&m(f.metalnessMap.channel),roughnessMapUv:je&&m(f.roughnessMap.channel),anisotropyMapUv:Dt&&m(f.anisotropyMap.channel),clearcoatMapUv:E&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:$&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:it&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:at&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:q&&m(f.sheenRoughnessMap.channel),specularMapUv:Y&&m(f.specularMap.channel),specularColorMapUv:st&&m(f.specularColorMap.channel),specularIntensityMapUv:xt&&m(f.specularIntensityMap.channel),transmissionMapUv:C&&m(f.transmissionMap.channel),thicknessMapUv:X&&m(f.thicknessMap.channel),alphaMapUv:nt&&m(f.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(se||tn),vertexNormals:!!z.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(At||nt),fog:!!L,useFog:f.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||z.attributes.normal===void 0&&se===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:_t,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:At&&f.map.isVideoTexture===!0&&Wt.getTransfer(f.map.colorSpace)===Jt,decodeVideoTextureEmissive:be&&f.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(f.emissiveMap.colorSpace)===Jt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Ge,flipSided:f.side===Ee,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Rt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&f.extensions.multiDraw===!0||ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function M(f){let S=[];if(f.shaderID?S.push(f.shaderID):(S.push(f.customVertexShaderID),S.push(f.customFragmentShaderID)),f.defines!==void 0)for(let I in f.defines)S.push(I),S.push(f.defines[I]);return f.isRawShaderMaterial===!1&&(g(S,f),p(S,f)),S.push(f.customProgramCacheKey),S.join()}function g(f,S){f.push(S.precision),f.push(S.outputColorSpace),f.push(S.envMapMode),f.push(S.envMapPMREM),f.push(S.envMapMaxLod),f.push(S.envMapSize),f.push(S.mapUv),f.push(S.alphaMapUv),f.push(S.lightMapUv),f.push(S.aoMapUv),f.push(S.bumpMapUv),f.push(S.normalMapUv),f.push(S.displacementMapUv),f.push(S.emissiveMapUv),f.push(S.metalnessMapUv),f.push(S.roughnessMapUv),f.push(S.anisotropyMapUv),f.push(S.clearcoatMapUv),f.push(S.clearcoatNormalMapUv),f.push(S.clearcoatRoughnessMapUv),f.push(S.diffuseRoughnessMapUv),f.push(S.iridescenceMapUv),f.push(S.iridescenceThicknessMapUv),f.push(S.sheenColorMapUv),f.push(S.sheenRoughnessMapUv),f.push(S.specularMapUv),f.push(S.specularColorMapUv),f.push(S.specularIntensityMapUv),f.push(S.transmissionMapUv),f.push(S.thicknessMapUv),f.push(S.combine),f.push(S.fogExp2),f.push(S.sizeAttenuation),f.push(S.morphTargetsCount),f.push(S.numSunLights),f.push(S.numDirLights),f.push(S.numPointLights),f.push(S.numSpotLights),f.push(S.numSpotLightMaps),f.push(S.numHemiLights),f.push(S.numRectAreaLights),f.push(S.numSunLightShadows),f.push(S.numDirLightShadows),f.push(S.numPointLightShadows),f.push(S.numSpotLightShadows),f.push(S.numSpotLightShadowsWithMaps),f.push(S.numLightProbeGrids),f.push(S.shadowMapType),f.push(S.toneMapping),f.push(S.numClippingPlanes),f.push(S.numClipIntersection),f.push(S.depthPacking)}function p(f,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function y(f){let S=h[f.type],I;if(S){let w=Ln[S];I=gh.clone(w.uniforms)}else I=f.uniforms;return I}function R(f,S){let I=u.get(S);return I!==void 0?++I.usedTimes:(I=new Sg(i,S,f,s),c.push(I),u.set(S,I)),I}function T(f){if(--f.usedTimes===0){let S=c.indexOf(f);c[S]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}}function A(f){o.remove(f)}function b(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:y,acquireProgram:R,releaseProgram:T,releaseShaderCache:A,programs:c,dispose:b}}function Ag(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function wg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Fh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Oh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,_,M,g,p){let y=i[t];return y===void 0?(y={id:h.id,object:h,geometry:m,material:_,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:g,group:p},i[t]=y):(y.id=h.id,y.object=h,y.geometry=m,y.material=_,y.materialVariant=a(h),y.groupOrder=M,y.renderOrder=h.renderOrder,y.z=g,y.group=p),t++,y}function l(h,m,_,M,g,p,y){y.reversedDepth===!0&&(g=-g);let R=o(h,m,_,M,g,p);_.transmission>0?n.push(R):_.transparent===!0?s.push(R):e.push(R)}function c(h,m,_,M,g,p){let y=o(h,m,_,M,g,p);_.transmission>0?n.unshift(y):_.transparent===!0?s.unshift(y):e.unshift(y)}function u(h,m){e.length>1&&e.sort(h||wg),n.length>1&&n.sort(m||Fh),s.length>1&&s.sort(m||Fh)}function d(){for(let h=t,m=i.length;h<m;h++){let _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Rg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Oh,i.set(n,[a])):s>=r.length?(a=new Oh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Cg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new kt};break;case"SpotLight":e={position:new F,direction:new F,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Ig(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Pg=0;function Lg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Dg(i){let t=new Cg,e=Ig(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new $t,a=new $t;function o(c){let u=0,d=0,h=0,m=0,_=0,M=0,g=0,p=0,y=0,R=0,T=0,A=0,b=0,f=0,S=0,I=0;c.sort(Lg);for(let N=0,U=c.length;N<U;N++){let L=c[N],z=L.color,H=L.intensity,J=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ri?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=z.r*H,d+=z.g*H,h+=z.b*H;else if(L.isSunLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=Q,n.sunShadowMap[_]=V;let gt=W.getViewportCount();for(let _t=0;_t<gt;_t++)n.sunShadowMatrix[M+_t]=W.getMatrix(_t),n.sunShadowCascade[M+_t]=W._cascadeData[_t];M+=gt,_++}n.sun[m]=K,m++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=L.shadow.matrix,A++}n.directional[g]=K,g++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(z).multiplyScalar(H),K.distance=J,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,n.spot[y]=K;let W=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,W.updateMatrices(L),L.castShadow&&I++),n.spotLightMatrix[y]=W.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[y]=Q,n.spotShadowMap[y]=V,f++}y++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy(z).multiplyScalar(H),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),n.rectArea[R]=K,R++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=L.shadow.matrix,b++}n.point[p]=K,p++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(H),K.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[T]=K,T++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let w=n.hash;(w.sunLength!==m||w.directionalLength!==g||w.pointLength!==p||w.spotLength!==y||w.rectAreaLength!==R||w.hemiLength!==T||w.numSunShadows!==_||w.numDirectionalShadows!==A||w.numPointShadows!==b||w.numSpotShadows!==f||w.numSpotMaps!==S)&&(n.sun.length=m,n.directional.length=g,n.spot.length=y,n.rectArea.length=R,n.point.length=p,n.hemi.length=T,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,w.sunLength=m,w.directionalLength=g,w.pointLength=p,w.spotLength=y,w.rectAreaLength=R,w.hemiLength=T,w.numSunShadows=_,w.numDirectionalShadows=A,w.numPointShadows=b,w.numSpotShadows=f,w.numSpotMaps=S,n.version=Pg++)}function l(c,u){let d=0,h=0,m=0,_=0,M=0,g=0,p=u.matrixWorldInverse;for(let y=0,R=c.length;y<R;y++){let T=c[y];if(T.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(p),d++}else if(T.isDirectionalLight){let A=n.directional[h];A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),h++}else if(T.isSpotLight){let A=n.spot[_];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),_++}else if(T.isRectAreaLight){let A=n.rectArea[M];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(T.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),M++}else if(T.isPointLight){let A=n.point[m];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(p),m++}else if(T.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function Bh(i){let t=new Dg(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ng(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Bh(i),t.set(s,[o])):r>=a.length?(o=new Bh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ug=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Og=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Bg=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],zh=new $t,Ys=new F,El=new F;function zg(i,t,e){let n=new xi,s=new Bt,r=new Bt,a=new ne,o=new Qr,l=new jr,c={},u=e.maxTextureSize,d={[ii]:Ee,[Ee]:ii,[Ge]:Ge},h=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Ug,fragmentShader:Fg}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let _=new _e;_.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new he(_,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fs;let p=this.type;this.render=function(b,f,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Nc&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fs);let I=i.getRenderTarget(),w=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(yi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=p!==this.type;L&&f.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(H=>H.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,H=b.length;z<H;z++){let J=b[z],V=J.shadow;if(V===void 0){Pt("WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let K=V.getFrameExtents();s.multiply(K),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,V.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Qi){if(J.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Ye(s.x,s.y,{format:ri,type:gn,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),V.map.texture.name=J.name+".shadowMap",V.map.depthTexture=new kn(s.x,s.y,$e),V.map.depthTexture.name=J.name+".shadowMapDepth",V.map.depthTexture.format=En,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=oe,V.map.depthTexture.magFilter=oe}else J.isPointLight?(V.map=new Js(s.x),V.map.depthTexture=new ws(s.x,mn)):(V.map=new Ye(s.x,s.y),V.map.depthTexture=new kn(s.x,s.y,mn)),V.map.depthTexture.name=J.name+".shadowMap",V.map.depthTexture.format=En,this.type===Fs?(V.map.depthTexture.compareFunction=W?ml:pl,V.map.depthTexture.minFilter=Fe,V.map.depthTexture.magFilter=Fe):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=oe,V.map.depthTexture.magFilter=oe);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();J.isPointLight!==!0&&V.updateMatrices(J,S);let gt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let _t=0;_t<Q;_t++){let Gt=V.getCamera(_t);if(J.isPointLight){let Z=V.camera,ft=V.matrix,vt=J.distance||Z.far;vt!==Z.far&&(Z.far=vt,Z.updateProjectionMatrix()),Ys.setFromMatrixPosition(J.matrixWorld),Z.position.copy(Ys),El.copy(Z.position),El.add(Og[_t]),Z.up.copy(Bg[_t]),Z.lookAt(El),Z.updateMatrixWorld(),ft.makeTranslation(-Ys.x,-Ys.y,-Ys.z),zh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),V._frustum.setFromProjectionMatrix(zh,Z.coordinateSystem,Z.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(V.map),i.clear());let Z=V.getViewport(_t);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}n=V.getFrustum(_t),T(f,S,Gt,J,gt,this.type)}V.isPointLightShadow!==!0&&this.type===Qi&&y(V,S),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(I,w,N)};function y(b,f){let S=t.update(M);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ye(s.x,s.y,{format:ri,type:gn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(f,null,S,h,M,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(f,null,S,m,M,null)}function R(b,f,S,I){let w=null,N=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)w=N;else if(w=S.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let U=w.uuid,L=f.uuid,z=c[U];z===void 0&&(z={},c[U]=z);let H=z[L];H===void 0&&(H=w.clone(),z[L]=H,f.addEventListener("dispose",A)),w=H}if(w.visible=f.visible,w.wireframe=f.wireframe,I===Qi?w.side=f.shadowSide!==null?f.shadowSide:f.side:w.side=f.shadowSide!==null?f.shadowSide:d[f.side],w.alphaMap=f.alphaMap,w.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,w.map=f.map,w.clipShadows=f.clipShadows,w.clippingPlanes=f.clippingPlanes,w.clipIntersection=f.clipIntersection,w.displacementMap=f.displacementMap,w.displacementScale=f.displacementScale,w.displacementBias=f.displacementBias,w.wireframeLinewidth=f.wireframeLinewidth,w.linewidth=f.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let U=i.properties.get(w);U.light=S}return w}function T(b,f,S,I,w,N){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===Qi)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let z=t.update(b),H=b.material;if(Array.isArray(H)){let J=z.groups;for(let V=0,K=J.length;V<K;V++){let W=J[V],Q=H[W.materialIndex];if(Q&&Q.visible){let gt=R(b,Q,I,N);b.onBeforeShadow(i,b,f,S,z,gt,W),i.renderBufferDirect(S,null,z,gt,b,W),b.onAfterShadow(i,b,f,S,z,gt,W)}}}else if(H.visible){let J=R(b,H,I,N);b.onBeforeShadow(i,b,f,S,z,J,null),i.renderBufferDirect(S,null,z,J,b,null),b.onAfterShadow(i,b,f,S,z,J,null)}}let L=b.children;for(let z=0,H=L.length;z<H;z++)T(L[z],f,S,I,w,N)}function A(b){b.target.removeEventListener("dispose",A);for(let S in c){let I=c[S],w=b.target.uuid;w in I&&(I[w].dispose(),delete I[w])}}}function kg(i,t){function e(){let C=!1,X=new ne,tt=null,nt=new ne(0,0,0,0);return{setMask:function(ct){tt!==ct&&!C&&(i.colorMask(ct,ct,ct,ct),tt=ct)},setLocked:function(ct){C=ct},setClear:function(ct,ht,Rt,et,Ut){Ut===!0&&(ct*=et,ht*=et,Rt*=et),X.set(ct,ht,Rt,et),nt.equals(X)===!1&&(i.clearColor(ct,ht,Rt,et),nt.copy(X))},reset:function(){C=!1,tt=null,nt.set(-1,0,0,0)}}}function n(){let C=!1,X=!1,tt=null,nt=null,ct=null;return{setReversed:function(ht){if(X!==ht){let Rt=t.get("EXT_clip_control");ht?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),X=ht;let et=ct;ct=null,this.setClear(et)}},getReversed:function(){return X},setTest:function(ht){ht?pt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(ht){tt!==ht&&!C&&(i.depthMask(ht),tt=ht)},setFunc:function(ht){if(X&&(ht=ph[ht]),nt!==ht){switch(ht){case Nr:i.depthFunc(i.NEVER);break;case Ur:i.depthFunc(i.ALWAYS);break;case Fr:i.depthFunc(i.LESS);break;case Wi:i.depthFunc(i.LEQUAL);break;case Or:i.depthFunc(i.EQUAL);break;case Br:i.depthFunc(i.GEQUAL);break;case zr:i.depthFunc(i.GREATER);break;case kr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=ht}},setLocked:function(ht){C=ht},setClear:function(ht){ct!==ht&&(ct=ht,X&&(ht=1-ht),i.clearDepth(ht))},reset:function(){C=!1,tt=null,nt=null,ct=null,X=!1}}}function s(){let C=!1,X=null,tt=null,nt=null,ct=null,ht=null,Rt=null,et=null,Ut=null;return{setTest:function(bt){C||(bt?pt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(bt){X!==bt&&!C&&(i.stencilMask(bt),X=bt)},setFunc:function(bt,ut,Ft){(tt!==bt||nt!==ut||ct!==Ft)&&(i.stencilFunc(bt,ut,Ft),tt=bt,nt=ut,ct=Ft)},setOp:function(bt,ut,Ft){(ht!==bt||Rt!==ut||et!==Ft)&&(i.stencilOp(bt,ut,Ft),ht=bt,Rt=ut,et=Ft)},setLocked:function(bt){C=bt},setClear:function(bt){Ut!==bt&&(i.clearStencil(bt),Ut=bt)},reset:function(){C=!1,X=null,tt=null,nt=null,ct=null,ht=null,Rt=null,et=null,Ut=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},m=new WeakMap,_=[],M=null,g=!1,p=null,y=null,R=null,T=null,A=null,b=null,f=null,S=new kt(0,0,0),I=0,w=!1,N=null,U=null,L=null,z=null,H=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=K>=2);let Q=null,gt={},_t=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),Z=new ne().fromArray(_t),ft=new ne().fromArray(Gt);function vt(C,X,tt,nt){let ct=new Uint8Array(4),ht=i.createTexture();i.bindTexture(C,ht),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<tt;Rt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(X+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ht}let Et={};Et[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(Wi),se(!1),an(qo),pt(i.CULL_FACE),le(yi);function pt(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function Nt(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function ue(C,X){return C===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===X&&h[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),h[i.DRAW_FRAMEBUFFER]=X,h[i.READ_FRAMEBUFFER]=X,!0):h[C]===X?!1:(i.bindFramebuffer(C,X),h[C]=X,!0)}function At(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),h[C]||null}function Kt(C,X){let tt=_,nt=!1;if(C){tt=m.get(X),tt===void 0&&(tt=[],m.set(X,tt));let ct=C.textures;if(tt.length!==ct.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Rt=ct.length;ht<Rt;ht++)tt[ht]=i.COLOR_ATTACHMENT0+ht;tt.length=ct.length,nt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,nt=!0);nt&&i.drawBuffers(tt)}function ie(C){return M!==C?(i.useProgram(C),M=C,!0):!1}let Vt={[Mi]:i.FUNC_ADD,[Fc]:i.FUNC_SUBTRACT,[Oc]:i.FUNC_REVERSE_SUBTRACT};Vt[Bc]=i.MIN,Vt[zc]=i.MAX;let Se={[kc]:i.ZERO,[Gc]:i.ONE,[Vc]:i.SRC_COLOR,[Jo]:i.SRC_ALPHA,[Zc]:i.SRC_ALPHA_SATURATE,[qc]:i.DST_COLOR,[Wc]:i.DST_ALPHA,[Hc]:i.ONE_MINUS_SRC_COLOR,[$o]:i.ONE_MINUS_SRC_ALPHA,[Yc]:i.ONE_MINUS_DST_COLOR,[Xc]:i.ONE_MINUS_DST_ALPHA,[Jc]:i.CONSTANT_COLOR,[$c]:i.ONE_MINUS_CONSTANT_COLOR,[Kc]:i.CONSTANT_ALPHA,[Qc]:i.ONE_MINUS_CONSTANT_ALPHA};function le(C,X,tt,nt,ct,ht,Rt,et,Ut,bt){if(C===yi){g===!0&&(Nt(i.BLEND),g=!1);return}if(g===!1&&(pt(i.BLEND),g=!0),C!==Uc){if(C!==p||bt!==w){if((y!==Mi||A!==Mi)&&(i.blendEquation(i.FUNC_ADD),y=Mi,A=Mi),bt)switch(C){case ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFunc(i.ONE,i.ONE);break;case Yo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ct("WebGLState: Invalid blending: ",C);break}else switch(C){case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yo:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zo:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",C);break}R=null,T=null,b=null,f=null,S.set(0,0,0),I=0,p=C,w=bt}return}ct=ct||X,ht=ht||tt,Rt=Rt||nt,(X!==y||ct!==A)&&(i.blendEquationSeparate(Vt[X],Vt[ct]),y=X,A=ct),(tt!==R||nt!==T||ht!==b||Rt!==f)&&(i.blendFuncSeparate(Se[tt],Se[nt],Se[ht],Se[Rt]),R=tt,T=nt,b=ht,f=Rt),(et.equals(S)===!1||Ut!==I)&&(i.blendColor(et.r,et.g,et.b,Ut),S.copy(et),I=Ut),p=C,w=!1}function Qe(C,X){C.side===Ge?Nt(i.CULL_FACE):pt(i.CULL_FACE);let tt=C.side===Ee;X&&(tt=!tt),se(tt),C.blending===ji&&C.transparent===!1?le(yi):le(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let nt=C.stencilWrite;o.setTest(nt),nt&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),He(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function an(C){C!==Lc?(pt(i.CULL_FACE),C!==U&&(C===qo?i.cullFace(i.BACK):C===Dc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),U=C}function be(C){C!==L&&(V&&i.lineWidth(C),L=C)}function He(C,X,tt){C?(pt(i.POLYGON_OFFSET_FILL),(z!==X||H!==tt)&&(z=X,H=tt,a.getReversed()&&(X=-X,tt=-tt),i.polygonOffset(X,tt))):Nt(i.POLYGON_OFFSET_FILL)}function je(C){C?pt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function tn(C){C===void 0&&(C=i.TEXTURE0+J-1),Q!==C&&(i.activeTexture(C),Q=C)}function D(C,X,tt){tt===void 0&&(Q===null?tt=i.TEXTURE0+J-1:tt=Q);let nt=gt[tt];nt===void 0&&(nt={type:void 0,texture:void 0},gt[tt]=nt),(nt.type!==C||nt.texture!==X)&&(Q!==tt&&(i.activeTexture(tt),Q=tt),i.bindTexture(C,X||Et[C]),nt.type=C,nt.texture=X)}function en(){let C=gt[Q];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(C){Ct("WebGLState:",C)}}function ae(){try{i.compressedTexImage3D(...arguments)}catch(C){Ct("WebGLState:",C)}}function rt(){try{i.texSubImage2D(...arguments)}catch(C){Ct("WebGLState:",C)}}function me(){try{i.texSubImage3D(...arguments)}catch(C){Ct("WebGLState:",C)}}function wt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ct("WebGLState:",C)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ct("WebGLState:",C)}}function E(){try{i.texStorage2D(...arguments)}catch(C){Ct("WebGLState:",C)}}function x(){try{i.texStorage3D(...arguments)}catch(C){Ct("WebGLState:",C)}}function O(){try{i.texImage2D(...arguments)}catch(C){Ct("WebGLState:",C)}}function j(){try{i.texImage3D(...arguments)}catch(C){Ct("WebGLState:",C)}}function $(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function it(C,X){d[C]!==X&&(i.pixelStorei(C,X),d[C]=X)}function at(C){Z.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function q(C){ft.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),ft.copy(C))}function Y(C,X){let tt=c.get(X);tt===void 0&&(tt=new WeakMap,c.set(X,tt));let nt=tt.get(C);nt===void 0&&(nt=i.getUniformBlockIndex(X,C.name),i.uniformBlockBinding(X,nt,nt),tt.set(C,nt))}function st(C,X,tt){let ct=c.get(X).get(C);l[ct]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,tt),l[ct]=tt)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},Q=null,gt={},h={},l={},m=new WeakMap,_=[],M=null,g=!1,p=null,y=null,R=null,T=null,A=null,b=null,f=null,S=new kt(0,0,0),I=0,w=!1,N=null,U=null,L=null,z=null,H=null,Z.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Nt,bindFramebuffer:ue,getBoundFramebuffer:At,drawBuffers:Kt,useProgram:ie,setBlending:le,setMaterial:Qe,setFlipSided:se,setCullFace:an,setLineWidth:be,setPolygonOffset:He,setScissorTest:je,activeTexture:tn,bindTexture:D,unbindTexture:en,compressedTexImage2D:re,compressedTexImage3D:ae,texImage2D:O,texImage3D:j,pixelStorei:it,getParameter:$,updateUBOMapping:Y,uniformBlockBinding:st,texStorage2D:E,texStorage3D:x,texSubImage2D:rt,texSubImage3D:me,compressedTexSubImage2D:wt,compressedTexSubImage3D:Dt,scissor:at,viewport:q,reset:xt}}function Gg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,u=new WeakMap,d=new Set,h,m=new WeakMap,_=new Set,M=new FinalizationRegistry(E=>_.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,x){return g?new OffscreenCanvas(E,x):qi("canvas")}function y(E,x,O){let j=1,$=Dt(E);if(($.width>O||$.height>O)&&(j=O/Math.max($.width,$.height)),j<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let it=Math.floor(j*$.width),at=Math.floor(j*$.height);h===void 0&&(h=p(it,at));let q=x?p(it,at):h;return q.width=it,q.height=at,q.getContext("2d").drawImage(E,0,0,it,at),Pt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+it+"x"+at+")."),q}else return"data"in E&&Pt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),E;return E}function R(E){return E.type===$e&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function T(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,x,O,j,$,it=!1){if(E!==null){if(i[E]!==void 0)return i[E];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let at;j&&(at=t.get("EXT_texture_norm16"),at||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=x;if(x===i.RED&&(O===i.FLOAT&&(q=i.R32F),O===i.HALF_FLOAT&&(q=i.R16F),O===i.UNSIGNED_BYTE&&(q=i.R8),O===i.UNSIGNED_SHORT&&at&&(q=at.R16_EXT),O===i.SHORT&&at&&(q=at.R16_SNORM_EXT)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.R8UI),O===i.UNSIGNED_SHORT&&(q=i.R16UI),O===i.UNSIGNED_INT&&(q=i.R32UI),O===i.BYTE&&(q=i.R8I),O===i.SHORT&&(q=i.R16I),O===i.INT&&(q=i.R32I)),x===i.RG&&(O===i.FLOAT&&(q=i.RG32F),O===i.HALF_FLOAT&&(q=i.RG16F),O===i.UNSIGNED_BYTE&&(q=i.RG8),O===i.UNSIGNED_SHORT&&at&&(q=at.RG16_EXT),O===i.SHORT&&at&&(q=at.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RG8UI),O===i.UNSIGNED_SHORT&&(q=i.RG16UI),O===i.UNSIGNED_INT&&(q=i.RG32UI),O===i.BYTE&&(q=i.RG8I),O===i.SHORT&&(q=i.RG16I),O===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGB8UI),O===i.UNSIGNED_SHORT&&(q=i.RGB16UI),O===i.UNSIGNED_INT&&(q=i.RGB32UI),O===i.BYTE&&(q=i.RGB8I),O===i.SHORT&&(q=i.RGB16I),O===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),O===i.UNSIGNED_INT&&(q=i.RGBA32UI),O===i.BYTE&&(q=i.RGBA8I),O===i.SHORT&&(q=i.RGBA16I),O===i.INT&&(q=i.RGBA32I)),x===i.RGB&&(O===i.UNSIGNED_SHORT&&at&&(q=at.RGB16_EXT),O===i.SHORT&&at&&(q=at.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),x===i.RGBA){let Y=it?ps:Wt.getTransfer($);O===i.FLOAT&&(q=i.RGBA32F),O===i.HALF_FLOAT&&(q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(q=Y===Jt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&at&&(q=at.RGBA16_EXT),O===i.SHORT&&at&&(q=at.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function f(E,x){let O;return E?x===null||x===mn||x===bi?O=i.DEPTH24_STENCIL8:x===$e?O=i.DEPTH32F_STENCIL8:x===ts&&(O=i.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===mn||x===bi?O=i.DEPTH_COMPONENT24:x===$e?O=i.DEPTH_COMPONENT32F:x===ts&&(O=i.DEPTH_COMPONENT16),O}function S(E,x){return R(E)===!0||E.isFramebufferTexture&&E.minFilter!==oe&&E.minFilter!==Fe?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function I(E){let x=new WeakRef(E);n.get(E).__ref=x,_.add(x),M.register(E,x,x)}function w(E){let x=n.get(E).__ref;x!==void 0&&(_.delete(x),M.unregister(x))}function N(E){L(E.target)}function U(E){z(E.target)}function L(E){E.removeEventListener("dispose",N),w(E),J(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&d.delete(E)}function z(E){E.removeEventListener("dispose",U),w(E),K(E)}function H(){for(let E of _){let x=E.deref();x!==void 0&&(x.isRenderTarget===!0?z(x):L(x))}_.clear(),d.clear()}function J(E){let x=n.get(E);if(x.__webglInit===void 0)return;let O=E.source,j=m.get(O);if(j){let $=j[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&V(E),Object.keys(j).length===0&&m.delete(O)}n.remove(E)}function V(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let O=E.source,j=m.get(O);delete j[x.__cacheKey],a.memory.textures--}function K(E){let x=n.get(E);x.__depthDisposeCallback&&x.__depthDisposeCallback();let O=E.depthTexture;if(O&&O.renderTarget===E&&L(O),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let it=0;it<x.__webglFramebuffer[$].length;it++)i.deleteFramebuffer(x.__webglFramebuffer[$][it]);else i.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)i.deleteFramebuffer(x.__webglFramebuffer[$]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let j=E.textures;for(let $=0,it=j.length;$<it;$++){let at=n.get(j[$]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove(j[$])}n.remove(E)}let W=0;function Q(){W=0}function gt(){return W}function _t(E){W=E}function Gt(){let E=W;return E>=s.maxTextures&&Pt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,E}function Z(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.mipmapsAutoUpdate),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function ft(E,x){let O=n.get(E);if(E.isVideoTexture&&me(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){let j=E.image;if(j===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{le(O,E,x);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function vt(E,x){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){le(O,E,x);return}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function Et(E,x){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){le(O,E,x);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function pt(E,x){let O=n.get(E);if(E.version>0&&O.__version!==E.version){Qe(O,E,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}let Nt={[Xi]:i.REPEAT,[Sn]:i.CLAMP_TO_EDGE,[Gr]:i.MIRRORED_REPEAT},ue={[oe]:i.NEAREST,[da]:i.NEAREST_MIPMAP_NEAREST,[al]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[eh]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},At={[rh]:i.NEVER,[gl]:i.ALWAYS,[ah]:i.LESS,[pl]:i.LEQUAL,[oh]:i.EQUAL,[ml]:i.GEQUAL,[lh]:i.GREATER,[ch]:i.NOTEQUAL};function Kt(E,x){let O=x.magFilter,j=x.minFilter;if(x.type===$e&&x.format!==En&&x.format!==In&&t.has("OES_texture_float_linear")===!1&&((O!==oe||j!==oe&&j!==da)&&bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=oe,j=j!==oe&&j!==Fe&&x.mipmaps.length>0?da:oe),i.texParameteri(E,i.TEXTURE_WRAP_S,Nt[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Nt[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Nt[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ue[O]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ue[j]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,At[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===oe||x.minFilter!==al&&x.minFilter!==Si||x.type===$e&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ie(E,x){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",N),I(x));let j=x.source,$=m.get(j);$===void 0&&($={},m.set(j,$));let it=Z(x);if(it!==E.__cacheKey){$[it]===void 0&&($[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),$[it].usedTimes++;let at=$[E.__cacheKey];at!==void 0&&($[E.__cacheKey].usedTimes--,at.usedTimes===0&&V(x)),E.__cacheKey=it,E.__webglTexture=$[it].texture}return O}function Vt(E,x,O){return Math.floor(Math.floor(E/O)/x)}function Se(E,x,O,j){let it=E.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,O,j,x.data);else{it.sort((xt,C)=>xt.start-C.start);let at=0;for(let xt=1;xt<it.length;xt++){let C=it[at],X=it[xt],tt=C.start+C.count,nt=Vt(X.start,x.width,4),ct=Vt(C.start,x.width,4);X.start<=tt+1&&nt===ct&&Vt(X.start+X.count-1,x.width,4)===nt?C.count=Math.max(C.count,X.start+X.count-C.start):(++at,it[at]=X)}it.length=at+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),Y=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let xt=0,C=it.length;xt<C;xt++){let X=it[xt],tt=Math.floor(X.start/4),nt=Math.ceil(X.count/4),ct=tt%x.width,ht=Math.floor(tt/x.width),Rt=nt,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(i.TEXTURE_2D,0,ct,ht,Rt,et,O,j,x.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function le(E,x,O){let j=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=i.TEXTURE_3D);let $=ie(E,x),it=x.source;e.bindTexture(j,E.__webglTexture,i.TEXTURE0+O);let at=n.get(it);if(it.version!==at.__version||$===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let et=Wt.getPrimaries(Wt.workingColorSpace),Ut=x.colorSpace===Hn?null:Wt.getPrimaries(x.colorSpace),bt=x.colorSpace===Hn||et===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Y=y(x.image,!1,s.maxTextureSize);Y=wt(x,Y);let st=r.convert(x.format,x.colorSpace),xt=r.convert(x.type),C=b(x.internalFormat,st,xt,x.normalized,x.colorSpace,x.isVideoTexture);Kt(j,x);let X,tt=x.mipmaps,nt=x.isVideoTexture!==!0,ct=at.__version===void 0||$===!0,ht=it.dataReady,Rt=S(x,Y);if(x.isDepthTexture)C=f(x.format===In,x.type),ct&&(nt?e.texStorage2D(i.TEXTURE_2D,1,C,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,C,Y.width,Y.height,0,st,xt,null));else if(x.isDataTexture)if(tt.length>0){nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Rt,C,tt[0].width,tt[0].height);for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,xt,X.data):e.texImage2D(i.TEXTURE_2D,et,C,X.width,X.height,0,st,xt,X.data);x.generateMipmaps=!1}else nt?(ct&&e.texStorage2D(i.TEXTURE_2D,Rt,C,Y.width,Y.height),ht&&Se(x,Y,st,xt)):e.texImage2D(i.TEXTURE_2D,0,C,Y.width,Y.height,0,st,xt,Y.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){nt&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,C,tt[0].width,tt[0].height,Y.depth);for(let et=0,Ut=tt.length;et<Ut;et++)if(X=tt[et],x.format!==_n)if(st!==null)if(nt){if(ht)if(x.layerUpdates.size>0){let bt=bl(X.width,X.height,x.format,x.type);for(let ut of x.layerUpdates){let Ft=X.data.subarray(ut*bt/X.data.BYTES_PER_ELEMENT,(ut+1)*bt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,ut,X.width,X.height,1,st,Ft)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,C,X.width,X.height,Y.depth,0,X.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,xt,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,C,X.width,X.height,Y.depth,0,st,xt,X.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Rt,C,tt[0].width,tt[0].height);for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],x.format!==_n?st!==null?nt?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,X.data):e.compressedTexImage2D(i.TEXTURE_2D,et,C,X.width,X.height,0,X.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,xt,X.data):e.texImage2D(i.TEXTURE_2D,et,C,X.width,X.height,0,st,xt,X.data)}else if(x.isDataArrayTexture)if(nt){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,C,Y.width,Y.height,Y.depth),ht)if(x.layerUpdates.size>0){let et=bl(Y.width,Y.height,x.format,x.type);for(let Ut of x.layerUpdates){let bt=Y.data.subarray(Ut*et/Y.data.BYTES_PER_ELEMENT,(Ut+1)*et/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,Y.width,Y.height,1,st,xt,bt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,st,xt,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,Y.width,Y.height,Y.depth,0,st,xt,Y.data);else if(x.isData3DTexture)nt?(ct&&e.texStorage3D(i.TEXTURE_3D,Rt,C,Y.width,Y.height,Y.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,st,xt,Y.data)):e.texImage3D(i.TEXTURE_3D,0,C,Y.width,Y.height,Y.depth,0,st,xt,Y.data);else if(x.isFramebufferTexture){if(ct)if(nt)e.texStorage2D(i.TEXTURE_2D,Rt,C,Y.width,Y.height);else{let et=Y.width,Ut=Y.height;for(let bt=0;bt<Rt;bt++)e.texImage2D(i.TEXTURE_2D,bt,C,et,Ut,0,st,xt,null),et>>=1,Ut>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==et){et.appendChild(Y),d.add(x),et.onpaint=Ft=>{let de=Ft.changedElements;for(let on of d)de.includes(on.image)&&(on.needsUpdate=!0)},et.requestPaint();return}let Ut;try{Ut=et.getElementImageDefaultSize(Y)}catch(Ft){if(Ft.name!=="InvalidStateError")throw Ft;et.requestPaint();return}let bt=Math.ceil(Ut.width),ut=Math.ceil(Ut.height);if(bt===0||ut===0)return;(ct||E.__width!==bt||E.__height!==ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,bt,ut,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=bt,E.__height=ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:bt,height:ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(nt&&ct){let et=Dt(tt[0]);e.texStorage2D(i.TEXTURE_2D,Rt,C,et.width,et.height)}for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,st,xt,X):e.texImage2D(i.TEXTURE_2D,et,C,st,xt,X);x.generateMipmaps=!1}else if(nt){if(ct){let et=Dt(Y);e.texStorage2D(i.TEXTURE_2D,Rt,C,et.width,et.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,xt,Y)}else e.texImage2D(i.TEXTURE_2D,0,C,st,xt,Y);R(x)&&x.mipmapsAutoUpdate===!0&&T(j),at.__version=it.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Qe(E,x,O){if(x.image.length!==6)return;let j=ie(E,x),$=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+O);let it=n.get($);if($.version!==it.__version||j===!0){e.activeTexture(i.TEXTURE0+O);let at=Wt.getPrimaries(Wt.workingColorSpace),q=x.colorSpace===Hn?null:Wt.getPrimaries(x.colorSpace),Y=x.colorSpace===Hn||at===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let st=x.isCompressedTexture||x.image[0].isCompressedTexture,xt=x.image[0]&&x.image[0].isDataTexture,C=[];for(let ut=0;ut<6;ut++)!st&&!xt?C[ut]=y(x.image[ut],!0,s.maxCubemapSize):C[ut]=xt?x.image[ut].image:x.image[ut],C[ut]=wt(x,C[ut]);let X=C[0],tt=r.convert(x.format,x.colorSpace),nt=r.convert(x.type),ct=b(x.internalFormat,tt,nt,x.normalized,x.colorSpace),ht=x.isVideoTexture!==!0,Rt=it.__version===void 0||j===!0,et=$.dataReady,Ut=S(x,X);Kt(i.TEXTURE_CUBE_MAP,x);let bt;if(x.isDepthTexture){if(ct=f(x.format===In,x.type),Rt)if(ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,X.width,X.height);else for(let ut=0;ut<6;ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,X.width,X.height,0,tt,nt,null)}else if(st){ht&&Rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ct,X.width,X.height);for(let ut=0;ut<6;ut++){bt=C[ut].mipmaps;for(let Ft=0;Ft<bt.length;Ft++){let de=bt[Ft];x.format!==_n?tt!==null?ht?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,0,0,de.width,de.height,tt,de.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,ct,de.width,de.height,0,de.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,0,0,de.width,de.height,tt,nt,de.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,ct,de.width,de.height,0,tt,nt,de.data)}}}else{if(bt=x.mipmaps,ht&&Rt){bt.length>0&&Ut++;let ut=Dt(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ct,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(xt){ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,C[ut].width,C[ut].height,tt,nt,C[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,C[ut].width,C[ut].height,0,tt,nt,C[ut].data);for(let Ft=0;Ft<bt.length;Ft++){let on=bt[Ft].image[ut].image;ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,0,0,on.width,on.height,tt,nt,on.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,ct,on.width,on.height,0,tt,nt,on.data)}}else{ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,tt,nt,C[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,tt,nt,C[ut]);for(let Ft=0;Ft<bt.length;Ft++){let de=bt[Ft];ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,0,0,tt,nt,de.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,ct,tt,nt,de.image[ut])}}}R(x)&&x.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),it.__version=$.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function se(E,x,O,j,$,it){let at=r.convert(O.format,O.colorSpace),q=r.convert(O.type),Y=b(O.internalFormat,at,q,O.normalized,O.colorSpace),st=n.get(x),xt=n.get(O);if(xt.__renderTarget=x,!st.__hasExternalTextures){let C=Math.max(1,x.width>>it),X=Math.max(1,x.height>>it);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,it,Y,C,X,x.depth,0,at,q,null):e.texImage2D($,it,Y,C,X,0,at,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,$,xt.__webglTexture,0,ae(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,$,xt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function an(E,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let j=x.depthTexture,$=j&&j.isDepthTexture?j.type:null,it=f(x.stencilBuffer,$),at=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(x),it,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(x),it,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,it,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,E)}else{let j=x.textures;for(let $=0;$<j.length;$++){let it=j[$],at=r.convert(it.format,it.colorSpace),q=r.convert(it.type),Y=b(it.internalFormat,at,q,it.normalized,it.colorSpace);rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(x),Y,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(x),Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(E,x,O){let j=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(x.depthTexture);$.__renderTarget=x;let it=j?x.depthTexture.image[0]:x.depthTexture.image;(!$.__webglTexture||it.width!==x.width||it.height!==x.height)&&(it.width=x.width,it.height=x.height,x.depthTexture.needsUpdate=!0),j?pt(x.depthTexture,0):ft(x.depthTexture,0);let at=$.__webglTexture,q=ae(x),Y=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,st=x.depthTexture.format===In?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===En)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Y,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Y,at,0);else if(x.depthTexture.format===In)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Y,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Y,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function He(E){let x=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let j=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",$)};j.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=j}if(E.depthTexture&&!x.__autoAllocateDepthBuffer)if(O)for(let j=0;j<6;j++)be(x.__webglFramebuffer[j],E,j);else E.texture.mipmaps.length>0?be(x.__webglFramebuffer[0],E,0):be(x.__webglFramebuffer,E,0);else if(O){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=i.createRenderbuffer(),an(x.__webglDepthbuffer[j],E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,it)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),an(x.__webglDepthbuffer,E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function je(E,x,O){let j=n.get(E);x!==void 0&&se(j.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&He(E)}function tn(E){let x=E.texture,O=n.get(E),j=n.get(x);E.addEventListener("dispose",U),I(E);let $=E.textures,it=E.isWebGLCubeRenderTarget===!0,at=$.length>1;if(at||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=x.version,a.memory.textures++),it){O.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps.length>0){O.__webglFramebuffer[q]=[];for(let Y=0;Y<x.mipmaps.length;Y++)O.__webglFramebuffer[q][Y]=i.createFramebuffer()}else O.__webglFramebuffer[q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){O.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)O.__webglFramebuffer[q]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(at)for(let q=0,Y=$.length;q<Y;q++){let st=n.get($[q]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&rt(E)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let q=0;q<$.length;q++){let Y=$[q];O.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[q]);let st=r.convert(Y.format,Y.colorSpace),xt=r.convert(Y.type),C=b(Y.internalFormat,st,xt,Y.normalized,Y.colorSpace,E.isXRRenderTarget===!0),X=ae(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,C,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,O.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),an(O.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)se(O.__webglFramebuffer[q][Y],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else se(O.__webglFramebuffer[q],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);R(x)?T(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(at){for(let q=0,Y=$.length;q<Y;q++){let st=$[q],xt=n.get(st),C=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,xt.__webglTexture),Kt(C,st),se(O.__webglFramebuffer,E,st,i.COLOR_ATTACHMENT0+q,C,0),R(st)&&T(C)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(q=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,j.__webglTexture),Kt(q,x),x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)se(O.__webglFramebuffer[Y],E,x,i.COLOR_ATTACHMENT0,q,Y);else se(O.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,q,0);R(x)?T(q):x.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&He(E)}function D(E){let x=E.textures;for(let O=0,j=x.length;O<j;O++){let $=x[O];if(R($)&&$.mipmapsAutoUpdate===!0){let it=A(E),at=n.get($).__webglTexture;e.bindTexture(it,at),T(it),e.unbindTexture()}}}let en=[];function re(E){if(E.samples>0){if(rt(E)===!1){let x=E.textures,O=E.width,j=E.height,$=i.COLOR_BUFFER_BIT,it=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(E),q=x.length>1;if(q)for(let st=0;st<x.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let st=0;st<x.length;st++){if(E.resolveDepthBuffer&&(E.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,O,j,0,0,O,j,$,i.NEAREST),l===!0&&(en.length=0,en.push(i.COLOR_ATTACHMENT0+st),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&en.push(it),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,en))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let st=0;st<x.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ae(E){return Math.min(s.maxSamples,E.samples)}function rt(E){let x=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function me(E){let x=a.render.frame;u.get(E)!==x&&(u.set(E,x),E.update())}function wt(E,x){let O=E.colorSpace,j=E.format,$=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==gi&&O!==Hn&&(Wt.getTransfer(O)===Jt?(j!==_n||$!==Je)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",O)),x}function Dt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=Q,this.getTextureUnits=gt,this.setTextureUnits=_t,this.setTexture2D=ft,this.setTexture2DArray=vt,this.setTexture3D=Et,this.setTextureCube=pt,this.rebindTextures=je,this.setupRenderTarget=tn,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=se,this.useMultisampledRTT=rt,this.dispose=H}function Vg(i,t){function e(n,s=Hn){let r,a=Wt.getTransfer(s);if(n===Je)return i.UNSIGNED_BYTE;if(n===pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ol)return i.BYTE;if(n===ll)return i.SHORT;if(n===ts)return i.UNSIGNED_SHORT;if(n===fa)return i.INT;if(n===mn)return i.UNSIGNED_INT;if(n===$e)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===ul)return i.ALPHA;if(n===dl)return i.RGB;if(n===_n)return i.RGBA;if(n===En)return i.DEPTH_COMPONENT;if(n===In)return i.DEPTH_STENCIL;if(n===ga)return i.RED;if(n===_a)return i.RED_INTEGER;if(n===ri)return i.RG;if(n===xa)return i.RG_INTEGER;if(n===va)return i.RGBA_INTEGER;if(n===ks||n===Gs||n===Vs||n===Hs)if(a===Jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ks)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ks)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ya||n===Ma||n===Sa||n===ba)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ta||n===Ea||n===Aa||n===wa||n===Ra||n===Ws||n===Ca)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ta||n===Ea)return a===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Aa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wa)return r.COMPRESSED_R11_EAC;if(n===Ra)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ws)return r.COMPRESSED_RG11_EAC;if(n===Ca)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ia||n===Pa||n===La||n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Ga||n===Va||n===Ha)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ia)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===La)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Da)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Na)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ua)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ba)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===za)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ka)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ga)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Va)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ha)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wa||n===Xa||n===qa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wa)return a===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ya||n===Za||n===Xs||n===Ja)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ya)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Hg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wg=`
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

}`,Dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Rs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Te({vertexShader:Hg,fragmentShader:Wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nl=class extends An{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,m=null,_=null,M=typeof XRWebGLBinding<"u",g=new Dl,p={},y=e.getContextAttributes(),R=null,T=null,A=[],b=[],f=new Bt,S=null,I=null,w=new Ne;w.viewport=new ne;let N=new Ne;N.viewport=new ne;let U=[w,N],L=new ua,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ft=A[Z];return ft===void 0&&(ft=new Ji,A[Z]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Z){let ft=A[Z];return ft===void 0&&(ft=new Ji,A[Z]=ft),ft.getGripSpace()},this.getHand=function(Z){let ft=A[Z];return ft===void 0&&(ft=new Ji,A[Z]=ft),ft.getHandSpace()};function J(Z){let ft=b.indexOf(Z.inputSource);if(ft===-1)return;let vt=A[ft];vt!==void 0&&(vt.update(Z.inputSource,Z.frame,c||a),vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<A.length;Z++){let ft=b[Z];ft!==null&&(b[Z]=null,A[Z].disconnect(ft))}z=null,H=null,g.reset();for(let Z in p)delete p[Z];if(t.setRenderTarget(R),m=null,h=null,d=null,s=null,T=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(f.width,f.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",V),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(f),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Et=null,pt=null;y.depth&&(pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=y.stencil?In:En,Et=y.stencil?bi:mn);let Nt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Nt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),T=new Ye(h.textureWidth,h.textureHeight,{format:_n,type:Je,depthTexture:new kn(h.textureWidth,h.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let vt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new Ye(m.framebufferWidth,m.framebufferHeight,{format:_n,type:Je,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(Z){for(let ft=0;ft<Z.removed.length;ft++){let vt=Z.removed[ft],Et=b.indexOf(vt);Et>=0&&(b[Et]=null,A[Et].disconnect(vt))}for(let ft=0;ft<Z.added.length;ft++){let vt=Z.added[ft],Et=b.indexOf(vt);if(Et===-1){for(let Nt=0;Nt<A.length;Nt++)if(Nt>=b.length){b.push(vt),Et=Nt;break}else if(b[Nt]===null){b[Nt]=vt,Et=Nt;break}if(Et===-1)break}let pt=A[Et];pt&&pt.connect(vt)}}function W(Z,ft){ft===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ft.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ft=Z.near,vt=Z.far;g.texture!==null&&(g.depthNear>0&&(ft=g.depthNear),g.depthFar>0&&(vt=g.depthFar)),L.near=N.near=w.near=ft,L.far=N.far=w.far=vt,(z!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,H=L.far),L.layers.mask=Z.layers.mask|6,w.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let Et=Z.parent,pt=L.cameras;W(L,Et);for(let Nt=0;Nt<pt.length;Nt++)W(pt[Nt],Et);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,L,Et)};function Q(Z,ft,vt){vt===null?Z.matrix.copy(ft.matrixWorld):(Z.matrix.copy(vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ft.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ft.projectionMatrix),Z.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Hr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Z){return p[Z]};let gt=null;function _t(Z,ft){if(u=ft.getViewerPose(c||a),_=ft,u!==null){let vt=u.views;m!==null&&(t.setRenderTargetFramebuffer(T,m.framebuffer),t.setRenderTarget(T));let Et=!1;vt.length!==L.cameras.length&&(L.cameras.length=0,Et=!0);for(let At=0;At<vt.length;At++){let Kt=vt[At],ie=null;if(m!==null)ie=m.getViewport(Kt);else{let Se=d.getViewSubImage(h,Kt);ie=Se.viewport,At===0&&(t.setRenderTargetTextures(T,Se.colorTexture,Se.depthStencilTexture),t.setRenderTarget(T))}let Vt=U[At];Vt===void 0&&(Vt=new Ne,Vt.layers.enable(At),Vt.viewport=new ne,U[At]=Vt),Vt.matrix.fromArray(Kt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Kt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(ie.x,ie.y,ie.width,ie.height),At===0&&(L.matrix.copy(Vt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Et===!0&&L.cameras.push(Vt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let At=d.getDepthInformation(vt[0]);At&&At.isValid&&At.texture&&g.init(At,s.renderState)}if(pt&&pt.includes("camera-access")&&M){t.state.unbindTexture(),d=n.getBinding();for(let At=0;At<vt.length;At++){let Kt=vt[At].camera;if(Kt){let ie=p[Kt];ie||(ie=new Rs,p[Kt]=ie);let Vt=d.getCameraImage(Kt);ie.sourceTexture=Vt}}}}for(let vt=0;vt<A.length;vt++){let Et=b[vt],pt=A[vt];Et!==null&&pt!==void 0&&pt.update(Et,ft,c||a)}gt&&gt(Z,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),_=null}let Gt=new kh;Gt.setAnimationLoop(_t),this.setAnimationLoop=function(Z){gt=Z},this.dispose=function(){}}},Xg=new $t,$h=new Lt;$h.set(-1,0,0,0,1,0,0,0,1);function qg(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,yl(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,R,T){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&m(g,p,T)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,R):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ee&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ee&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),R=y.envMap,T=y.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(T)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply($h),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,R){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=R*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ee&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yg(i,t,e,n){let s={},r={};function a(y,R){let T=R.program;n.uniformBlockBinding(y,T,s[y.id])}function o(y,R){let T=s[y.id];T===void 0&&(_(y),T=l(y),s[y.id]=T,y.addEventListener("dispose",g));let A=R.program;n.updateUBOMapping(y,A);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let R=i.createBuffer(),T=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(y){let R=s[y.id],T=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let b=0,f=T.length;b<f;b++){let S=T[b];if(Array.isArray(S))for(let I=0,w=S.length;I<w;I++)u(S[I],b,I,A);else u(S,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,R,T,A){if(h(y,R,T,A)===!0){let b=y.__offset,f=y.value;if(Array.isArray(f)){let S=0;for(let I=0;I<f.length;I++){let w=f[I],N=M(w,!0);d(w,y.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function d(y,R,T){typeof y=="number"||typeof y=="boolean"?R[T]=y:y.isMatrix3?(R[T]=y.elements[0],R[T+1]=y.elements[1],R[T+2]=y.elements[2],R[T+3]=0,R[T+4]=y.elements[3],R[T+5]=y.elements[4],R[T+6]=y.elements[5],R[T+7]=0,R[T+8]=y.elements[6],R[T+9]=y.elements[7],R[T+10]=y.elements[8],R[T+11]=0):ArrayBuffer.isView(y)?R.set(y.subarray(0,R.length-T),T):y.toArray(R,T)}function h(y,R,T,A){let b=y.value,f=R+"_"+T;if(Array.isArray(b)){A[f]===void 0&&(A[f]=[]);let S=A[f],I=!1;for(let w=0;w<b.length;w++)m(b[w],S,w)===!0&&(I=!0);return I}return m(b,A,f)}function m(y,R,T){if(R[T]===void 0)return typeof y=="number"||typeof y=="boolean"?R[T]=y:ArrayBuffer.isView(y)?R[T]=y.slice():R[T]=y.clone(),!0;{let A=R[T];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return R[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function _(y){let R=y.uniforms,T=0,A=16;for(let f=0,S=R.length;f<S;f++){let I=Array.isArray(R[f])?R[f]:[R[f]];for(let w=0,N=I.length;w<N;w++){let U=I[w],L=Array.isArray(U.value)?U.value:[U.value],z=Array.isArray(R[f])||Array.isArray(U.value),H=T;for(let V=0,K=L.length;V<K;V++){let W=L[V],Q=M(W,z),gt=T%A,_t=gt%Q.boundary,Gt=gt+_t;T+=_t,Gt!==0&&A-Gt<Q.storage&&(T+=A-Gt),V===0&&(H=T),T+=Q.storage}let J=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new J((T-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}let b=T%A;return b>0&&(T+=A-b),y.__size=T,y.__cache={},this}function M(y,R){let T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=16,T.storage=48):y.isMatrix4?(T.boundary=16,T.storage=64):y.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(T.boundary=16,T.storage=y.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",y),R===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(y){let R=y.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var Zg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pn=null;function Jg(){return Pn===null&&(Pn=new bs(Zg,16,16,ri,gn),Pn.name="DFG_LUT",Pn.minFilter=Fe,Pn.magFilter=Fe,Pn.wrapS=Sn,Pn.wrapT=Sn,Pn.generateMipmaps=!1,Pn.needsUpdate=!0),Pn}var no=class{constructor(t={}){let{canvas:e=uh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:m=Je}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let M=m,g=new Set([va,xa,_a]),p=new Set([Je,mn,ts,bi,pa,ma]),y=new Uint32Array(4),R=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,f=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,N=!1,U=null,L=null,z=null,H=null;this._outputColorSpace=qe;let J=0,V=0,K=null,W=-1,Q=null,gt=new ne,_t=new ne,Gt=null,Z=new kt(0),ft=0,vt=e.width,Et=e.height,pt=1,Nt=null,ue=null,At=new ne(0,0,vt,Et),Kt=new ne(0,0,vt,Et),ie=!1,Vt=new xi,Se=new Zr,le=!1,Qe=!1,se=new $t,an=new F,be=new ne,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function tn(){return K===null?pt:1}let D=n;function en(v,P){return e.getContext(v,P)}let re,ae,rt,me,wt,Dt,E,x,O,j,$,it,at,q,Y,st,xt,C,X,tt,nt,ct,ht;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),D===null){let P="webgl2";if(D=en(P,v),D===null)throw en(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(v){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Ct("WebGLRenderer: "+v.message),v}function Rt(){re=new am(D),re.init(),nt=new Vg(D,re),ae=new Jp(D,re,t,nt),rt=new kg(D,re),ae.reversedDepthBuffer&&h&&rt.buffers.depth.setReversed(!0),L=D.createFramebuffer(),z=D.createFramebuffer(),H=D.createFramebuffer(),me=new cm(D),wt=new Ag,Dt=new Gg(D,re,rt,wt,ae,nt,me),E=new rm(w),x=new od(D),ct=new Yp(D,x),O=new om(D,x,me,ct),j=new um(D,O,x,ct,me),C=new hm(D,ae,Dt),Y=new $p(wt),$=new Eg(w,E,re,ae,ct,Y),it=new qg(w,wt),at=new Rg,q=new Ng(re),xt=new qp(w,E,rt,j,_,l),st=new zg(w,j,ae),ht=new Yg(D,me,ae,rt),X=new Zp(D,re,me),tt=new lm(D,re,me),me.programs=$.programs,w.capabilities=ae,w.extensions=re,w.properties=wt,w.renderLists=at,w.shadowMap=st,w.state=rt,w.info=me}M!==Je&&(I=new fm(M,e.width,e.height,o,s,r));let et=new Nl(w,D);this.xr=et,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let v=re.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=re.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(v){v===void 0||v===pt||(pt=v,this.setSize(vt,Et,!1))},this.getSize=function(v){return v.set(vt,Et)},this.setSize=function(v,P,G=!0){if(et.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=v,Et=P,e.width=Math.floor(v*pt),e.height=Math.floor(P*pt),G===!0&&(e.style.width=v+"px",e.style.height=P+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(vt*pt,Et*pt).floor()},this.setDrawingBufferSize=function(v,P,G){vt=v,Et=P,pt=G,e.width=Math.floor(v*G),e.height=Math.floor(P*G),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(M===Je){Ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(gt)},this.getViewport=function(v){return v.copy(At)},this.setViewport=function(v,P,G,B){v.isVector4?At.set(v.x,v.y,v.z,v.w):At.set(v,P,G,B),rt.viewport(gt.copy(At).multiplyScalar(tn()).round())},this.getScissor=function(v){return v.copy(Kt)},this.setScissor=function(v,P,G,B){v.isVector4?Kt.set(v.x,v.y,v.z,v.w):Kt.set(v,P,G,B),rt.scissor(_t.copy(Kt).multiplyScalar(tn()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(v){rt.setScissorTest(ie=v)},this.setOpaqueSort=function(v){Nt=v},this.setTransparentSort=function(v){ue=v},this.getClearColor=function(v){return v.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,G=!0){let B=0;if(v){let k=!1;if(K!==null){let ot=K.texture.format;k=g.has(ot)}if(k){let ot=K.texture.type,yt=p.has(ot),lt=xt.getClearColor(),mt=xt.getClearAlpha(),Tt=lt.r,It=lt.g,Ht=lt.b;yt?(y[0]=Tt,y[1]=It,y[2]=Ht,y[3]=mt,D.clearBufferuiv(D.COLOR,0,y)):(R[0]=Tt,R[1]=It,R[2]=Ht,R[3]=mt,D.clearBufferiv(D.COLOR,0,R))}else B|=D.COLOR_BUFFER_BIT}P&&(B|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(B|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&D.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),U=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),I!==null&&I.dispose(),xt.dispose(),at.dispose(),q.dispose(),Dt.dispose(),wt.dispose(),E.dispose(),j.dispose(),O.dispose(),ct.dispose(),ht.dispose(),$.dispose(),et.dispose(),et.removeEventListener("sessionstart",Yl),et.removeEventListener("sessionend",Zl),li.stop()};function Ut(v){v.preventDefault(),xl("WebGLRenderer: Context Lost."),N=!0}function bt(){xl("WebGLRenderer: Context Restored."),N=!1;let v=me.autoReset,P=st.enabled,G=st.autoUpdate,B=st.needsUpdate,k=st.type;Rt(),me.autoReset=v,st.enabled=P,st.autoUpdate=G,st.needsUpdate=B,st.type=k}function ut(v){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ft(v){let P=v.target;P.removeEventListener("dispose",Ft),de(P)}function de(v){on(v),wt.remove(v)}function on(v){let P=wt.get(v).programs;P!==void 0&&(P.forEach(function(G){$.releaseProgram(G)}),(v.isShaderMaterial||v.isNodeMaterial)&&$.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,G,B,k,ot){P===null&&(P=He);let yt=k.isMesh&&k.matrixWorld.determinantAffine()<0,lt=_u(v,P,G,B,k);rt.setMaterial(B,yt);let mt=G.index,Tt=1;if(B.wireframe===!0){if(mt=O.getWireframeAttribute(G),mt===void 0)return;Tt=2}let It=G.drawRange,Ht=G.attributes.position,St=It.start*Tt,zt=(It.start+It.count)*Tt;ot!==null&&(St=Math.max(St,ot.start*Tt),zt=Math.min(zt,(ot.start+ot.count)*Tt)),mt!==null?(St=Math.max(St,0),zt=Math.min(zt,mt.count)):Ht!=null&&(St=Math.max(St,0),zt=Math.min(zt,Ht.count));let ce=zt-St;if(ce<0||ce===1/0)return;ct.setup(k,B,lt,G,mt);let jt,Qt=X;if(mt!==null&&(jt=x.get(mt),Qt=tt,Qt.setIndex(jt)),k.isMesh)B.wireframe===!0?(rt.setLineWidth(B.wireframeLinewidth*tn()),Qt.setMode(D.LINES)):Qt.setMode(D.TRIANGLES);else if(k.isLine){let we=B.linewidth;we===void 0&&(we=1),rt.setLineWidth(we*tn()),k.isLineSegments?Qt.setMode(D.LINES):k.isLineLoop?Qt.setMode(D.LINE_LOOP):Qt.setMode(D.LINE_STRIP)}else k.isPoints?Qt.setMode(D.POINTS):k.isSprite&&Qt.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Qt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let we=k._multiDrawStarts,Mt=k._multiDrawCounts,De=k._multiDrawCount,Zt=mt?x.get(mt).bytesPerElement:1,ci=wt.get(B).currentProgram.getUniforms();for(let Re=0;Re<De;Re++)ci.setValue(D,"_gl_DrawID",Re),Qt.render(we[Re]/Zt,Mt[Re])}else if(k.isInstancedMesh)Qt.renderInstances(St,ce,k.count);else if(G.isInstancedBufferGeometry){let we=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Mt=Math.min(G.instanceCount,we);Qt.renderInstances(St,ce,Mt)}else Qt.render(St,ce)};function ql(v,P,G,B){U!==null&&v.isNodeMaterial&&U.setObject(B,v),le===!0&&Y.setState(v,G,!1),v.transparent===!0&&v.side===Ge&&v.forceSinglePass===!1?(v.side=Ee,v.needsUpdate=!0,as(v,P,B),v.side=ii,v.needsUpdate=!0,as(v,P,B),v.side=Ge):as(v,P,B)}this.compile=function(v,P,G=null){G===null&&(G=v),U!==null&&U.renderStart(v,P,G),b=q.get(G),b.init(P),S.push(b),G.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),v!==G&&v.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),Qe=this.localClippingEnabled,le=Y.init(this.clippingPlanes,Qe),le===!0&&Y.setGlobalState(this.clippingPlanes,P),U!==null&&st.render(b.state.shadowsArray,G,P);let B=new Set;return v.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ot=k.material;if(ot)if(Array.isArray(ot))for(let yt=0;yt<ot.length;yt++){let lt=ot[yt];ql(lt,G,P,k),B.add(lt)}else ql(ot,G,P,k),B.add(ot)}),b=S.pop(),U!==null&&U.renderEnd(),B},this.compileAsync=function(v,P,G=null){let B=this.compile(v,P,G);return new Promise(k=>{function ot(){if(B.forEach(function(yt){let mt=wt.get(yt).currentProgram;(mt===void 0||mt.isReady())&&B.delete(yt)}),B.size===0){k(v);return}setTimeout(ot,10)}re.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let po=null;function mu(v){po&&po(v)}function Yl(){li.stop()}function Zl(){li.start()}let li=new kh;li.setAnimationLoop(mu),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(v){po=v,et.setAnimationLoop(v),v===null?li.stop():li.start()},et.addEventListener("sessionstart",Yl),et.addEventListener("sessionend",Zl),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(v,P);let G=et.enabled===!0&&et.isPresenting===!0,B=I!==null&&(K===null||G)&&I.begin(w,K);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(P),P=et.getCamera()),v.isScene===!0&&v.onBeforeRender(w,v,P,K),b=q.get(v,S.length),b.init(P),b.state.textureUnits=Dt.getTextureUnits(),S.push(b),se.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Se.setFromArrayCamera(P):Vt.setFromProjectionMatrix(se,sn,P.reversedDepth),Qe=this.localClippingEnabled,le=Y.init(this.clippingPlanes,Qe),A=at.get(v,f.length),A.init(),f.push(A),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let yt=w.xr.getDepthSensingMesh();yt!==null&&mo(yt,P,-1/0,w.sortObjects)}mo(v,P,0,w.sortObjects),A.finish(),U!==null&&U.updateLights(b.state.lightsArray),w.sortObjects===!0&&A.sort(Nt,ue),je=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,je&&xt.addToRenderList(A,v),this.info.autoReset===!0&&this.info.reset(),le===!0&&Y.beginShadows();let k=b.state.shadowsArray;if(st.render(k,v,P),le===!0&&Y.endShadows(),(B&&I.hasRenderPass())===!1){let yt=A.opaque,lt=A.transmissive;if(b.setupLights(),P.isArrayCamera){let mt=P.cameras;if(lt.length>0)for(let Tt=0,It=mt.length;Tt<It;Tt++){let Ht=mt[Tt];$l(yt,lt,v,Ht)}je&&xt.render(v);for(let Tt=0,It=mt.length;Tt<It;Tt++){let Ht=mt[Tt];Jl(A,v,Ht,Ht.viewport)}}else lt.length>0&&$l(yt,lt,v,P),je&&xt.render(v),Jl(A,v,P)}K!==null&&V===0&&(Dt.updateMultisampleRenderTarget(K),Dt.updateRenderTargetMipmap(K)),B&&I.end(w),v.isScene===!0&&v.onAfterRender(w,v,P),ct.resetDefaultState(),W=-1,Q=null,S.pop(),S.length>0?(b=S[S.length-1],Dt.setTextureUnits(b.state.textureUnits),le===!0&&Y.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,f.pop(),f.length>0?A=f[f.length-1]:A=null,U!==null&&U.renderEnd()};function mo(v,P,G,B){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)G=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)b.pushLight(v),v.castShadow&&b.pushShadow(v);else if(v.isSprite){let yt=P.isArrayCamera?Se:Vt;if(!v.frustumCulled||v.intersectsFrustum(yt)){B&&be.setFromMatrixPosition(v.matrixWorld).applyMatrix4(se);let lt=j.update(v),mt=v.material;mt.visible&&A.push(v,lt,mt,G,be.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let yt=P.isArrayCamera?Se:Vt;if(!v.frustumCulled||v.intersectsFrustum(yt)){let lt=j.update(v),mt=v.material;if(B&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),be.copy(v.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),be.copy(lt.boundingSphere.center)),be.applyMatrix4(v.matrixWorld).applyMatrix4(se)),Array.isArray(mt)){let Tt=lt.groups;for(let It=0,Ht=Tt.length;It<Ht;It++){let St=Tt[It],zt=mt[St.materialIndex];zt&&zt.visible&&A.push(v,lt,zt,G,be.z,St,P)}}else mt.visible&&A.push(v,lt,mt,G,be.z,null,P)}}}let ot=v.children;for(let yt=0,lt=ot.length;yt<lt;yt++)mo(ot[yt],P,G,B)}function Jl(v,P,G,B){let{opaque:k,transmissive:ot,transparent:yt}=v;b.setupLightsView(G),le===!0&&Y.setGlobalState(w.clippingPlanes,G),B&&rt.viewport(gt.copy(B)),k.length>0&&er(k,P,G),ot.length>0&&er(ot,P,G),yt.length>0&&er(yt,P,G),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function $l(v,P,G,B){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[B.id]===void 0){let St=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[B.id]=new Ye(1,1,{generateMipmaps:!0,type:St?gn:Je,minFilter:Si,samples:Math.max(4,ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let ot=b.state.transmissionRenderTarget[B.id],yt=B.viewport||gt;ot.setSize(yt.z*w.transmissionResolutionScale,yt.w*w.transmissionResolutionScale);let lt=w.getRenderTarget(),mt=w.getActiveCubeFace(),Tt=w.getActiveMipmapLevel();w.setRenderTarget(ot),w.getClearColor(Z),ft=w.getClearAlpha(),ft<1&&w.setClearColor(16777215,.5),w.clear(),je&&xt.render(G);let It=w.toneMapping;w.toneMapping=Cn;let Ht=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),b.setupLightsView(B),le===!0&&Y.setGlobalState(w.clippingPlanes,B),er(v,G,B),Dt.updateMultisampleRenderTarget(ot),Dt.updateRenderTargetMipmap(ot),re.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let zt=0,ce=P.length;zt<ce;zt++){let jt=P[zt],{object:Qt,geometry:we,material:Mt,group:De}=jt;if(Mt.side===Ge&&Qt.layers.test(B.layers)){let Zt=Mt.side;Mt.side=Ee,Mt.needsUpdate=!0,Kl(Qt,G,B,we,Mt,De),Mt.side=Zt,Mt.needsUpdate=!0,St=!0}}St===!0&&(Dt.updateMultisampleRenderTarget(ot),Dt.updateRenderTargetMipmap(ot))}w.setRenderTarget(lt,mt,Tt),w.setClearColor(Z,ft),Ht!==void 0&&(B.viewport=Ht),w.toneMapping=It}function er(v,P,G){let B=P.isScene===!0?P.overrideMaterial:null;for(let k=0,ot=v.length;k<ot;k++){let yt=v[k],{object:lt,geometry:mt,group:Tt}=yt,It=yt.material;It.allowOverride===!0&&B!==null&&(It=B),lt.layers.test(G.layers)&&Kl(lt,P,G,mt,It,Tt)}}function Kl(v,P,G,B,k,ot){U!==null&&k.isNodeMaterial&&U.setObject(v,k),v.onBeforeRender(w,P,G,B,k,ot),v.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),k.onBeforeRender(w,P,G,B,v,ot),k.transparent===!0&&k.side===Ge&&k.forceSinglePass===!1?(k.side=Ee,k.needsUpdate=!0,w.renderBufferDirect(G,P,B,k,v,ot),k.side=ii,k.needsUpdate=!0,w.renderBufferDirect(G,P,B,k,v,ot),k.side=Ge):w.renderBufferDirect(G,P,B,k,v,ot),v.onAfterRender(w,P,G,B,k,ot)}function Ql(v){let P=0;for(let G of v)G.texture!==null&&P++;return P}function as(v,P,G){P.isScene!==!0&&(P=He);let B=wt.get(v),k=b.state.lights,ot=b.state.shadowsArray,yt=k.state.version,lt=$.getParameters(v,k.state,ot,P,G,b.state.lightProbeGridArray),mt=$.getProgramCacheKey(lt),Tt=B.programs;B.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,B.fog=P.fog;let It=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;B.envMap=E.get(v.envMap||B.environment,It),B.envMapRotation=B.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Tt===void 0&&(v.addEventListener("dispose",Ft),Tt=new Map,B.programs=Tt,B.programVariants=new Map);let Ht=Tt.get(mt);if(Ht!==void 0){if(B.currentProgram===Ht&&B.lightsStateVersion===yt)return tc(v,lt),Ht}else lt.uniforms=$.getUniforms(v),U!==null&&v.isNodeMaterial&&U.build(v,G,lt),v.onBeforeCompile(lt,w),Ht=$.acquireProgram(lt,mt),Tt.set(mt,Ht),B.uniforms=lt.uniforms;let St=B.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(St.clippingPlanes=Y.uniform),tc(v,lt),B.needsLights=vu(v),B.lightsStateVersion=yt,B.needsLights&&(St.ambientLightColor.value=k.state.ambient,St.sunLights.value=k.state.sun,St.sunLightShadows.value=k.state.sunShadow,St.directionalLights.value=k.state.directional,St.directionalLightShadows.value=k.state.directionalShadow,St.spotLights.value=k.state.spot,St.spotLightShadows.value=k.state.spotShadow,St.rectAreaLights.value=k.state.rectArea,St.ltc_1.value=k.state.rectAreaLTC1,St.ltc_2.value=k.state.rectAreaLTC2,St.pointLights.value=k.state.point,St.pointLightShadows.value=k.state.pointShadow,St.hemisphereLights.value=k.state.hemi,St.sunShadowMatrix.value=k.state.sunShadowMatrix,St.sunShadowCascade.value=k.state.sunShadowCascade,St.directionalShadowMatrix.value=k.state.directionalShadowMatrix,St.spotLightMatrix.value=k.state.spotLightMatrix,St.spotLightMap.value=k.state.spotLightMap,St.pointShadowMatrix.value=k.state.pointShadowMatrix),B.numLightProbeGrids=Ql(b.state.lightProbeGridArray),B.currentProgram=Ht,B.uniformsList=null,Ht}function gu(v,P,G,B,k){let ot=wt.get(v),yt=ot.currentProgram.id+","+B+","+k,lt=ot.programVariants.get(yt);return lt===void 0?(lt=as(v,P,G),ot.programVariants.set(yt,lt)):(ot.currentProgram=lt,ot.uniformsList=null,ot.outputColorSpace=B,ot.toneMapping=k),lt}function jl(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=es.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function tc(v,P){let G=wt.get(v);G.outputColorSpace=P.outputColorSpace,G.batching=P.batching,G.batchingColor=P.batchingColor,G.instancing=P.instancing,G.instancingColor=P.instancingColor,G.instancingMorph=P.instancingMorph,G.skinning=P.skinning,G.morphTargets=P.morphTargets,G.morphNormals=P.morphNormals,G.morphColors=P.morphColors,G.morphTargetsCount=P.morphTargetsCount,G.numClippingPlanes=P.numClippingPlanes,G.numIntersection=P.numClipIntersection,G.vertexAlphas=P.vertexAlphas,G.vertexTangents=P.vertexTangents,G.toneMapping=P.toneMapping}function _u(v,P,G,B,k){P.isScene!==!0&&(P=He),Dt.resetTextureUnits();let ot=P.fog,yt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?P.environment:null,lt=K===null?w.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Wt.workingColorSpace,mt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Tt=E.get(B.envMap||yt,mt),It=B.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ht=!!G.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),St=!!G.morphAttributes.position,zt=!!G.morphAttributes.normal,ce=!!G.morphAttributes.color,jt=Cn;B.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(jt=w.toneMapping);let Qt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,we=Qt!==void 0?Qt.length:0,Mt=wt.get(B),De=b.state.lights;if(le===!0&&(Qe===!0||v!==Q)){let te=v===Q&&B.id===W;Y.setState(B,v,te)}let Zt=!1,ci=!1;B.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==De.state.version||k.isBatchedMesh&&Mt.batching===!1||!k.isBatchedMesh&&Mt.batching===!0||k.isBatchedMesh&&Mt.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Mt.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Mt.instancing===!1||!k.isInstancedMesh&&Mt.instancing===!0||k.isSkinnedMesh&&Mt.skinning===!1||!k.isSkinnedMesh&&Mt.skinning===!0||k.isInstancedMesh&&Mt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Mt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Mt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Mt.instancingMorph===!1&&k.morphTexture!==null||Mt.envMap!==Tt||B.fog===!0&&Mt.fog!==ot||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Y.numPlanes||Mt.numIntersection!==Y.numIntersection)||Mt.vertexAlphas!==It||Mt.vertexTangents!==Ht||Mt.morphTargets!==St||Mt.morphNormals!==zt||Mt.morphColors!==ce||Mt.morphTargetsCount!==we||Mt.numLightProbeGrids!==Ql(b.state.lightProbeGridArray)?Zt=!0:(Mt.outputColorSpace!==lt||Mt.toneMapping!==jt)&&(ci=!0):(Zt=!0,Mt.__version=B.version);let Re=Mt.currentProgram;(Zt===!0||ci===!0)&&(Re=ci===!0?gu(B,P,k,lt,jt):as(B,P,k),U&&B.isNodeMaterial&&U.onUpdateProgram(B,Re,Mt));let nr=!1,qn=!1,hi=!1,qt=Re.getUniforms(),ye=Mt.uniforms;if(rt.useProgram(Re.program)&&(nr=!0,qn=!0,hi=!0),B.id!==W&&(W=B.id,qn=!0),nr||Q!==v){rt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),qt.setValue(D,"projectionMatrix",v.projectionMatrix),qt.setValue(D,"viewMatrix",v.matrixWorldInverse);let ge=qt.map.cameraPosition;ge!==void 0&&ge.setValue(D,an.setFromMatrixPosition(v.matrixWorld)),ae.logarithmicDepthBuffer&&qt.setValue(D,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&qt.setValue(D,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,qn=!0,hi=!0)}if(Mt.needsLights&&(De.state.sunShadowMap.length>0&&qt.setValue(D,"sunShadowMap",De.state.sunShadowMap,Dt),De.state.directionalShadowMap.length>0&&qt.setValue(D,"directionalShadowMap",De.state.directionalShadowMap,Dt),De.state.spotShadowMap.length>0&&qt.setValue(D,"spotShadowMap",De.state.spotShadowMap,Dt),De.state.pointShadowMap.length>0&&qt.setValue(D,"pointShadowMap",De.state.pointShadowMap,Dt)),k.isSkinnedMesh){qt.setOptional(D,k,"bindMatrix"),qt.setOptional(D,k,"bindMatrixInverse");let te=k.skeleton;te&&(te.boneTexture===null&&te.computeBoneTexture(),qt.setValue(D,"boneTexture",te.boneTexture,Dt))}k.isBatchedMesh&&(qt.setOptional(D,k,"batchingTexture"),qt.setValue(D,"batchingTexture",k._matricesTexture,Dt),qt.setOptional(D,k,"batchingIdTexture"),qt.setValue(D,"batchingIdTexture",k._indirectTexture,Dt),qt.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&qt.setValue(D,"batchingColorTexture",k._colorsTexture,Dt));let ln=G.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&C.update(k,G,Re),(qn||Mt.receiveShadow!==k.receiveShadow)&&(Mt.receiveShadow=k.receiveShadow,qt.setValue(D,"receiveShadow",k.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&P.environment!==null&&(ye.envMapIntensity.value=P.environmentIntensity),ye.dfgLUT!==void 0&&(ye.dfgLUT.value=Jg()),qn){if(qt.setValue(D,"toneMappingExposure",w.toneMappingExposure),Mt.needsLights&&xu(ye,hi),ot&&B.fog===!0&&it.refreshFogUniforms(ye,ot),it.refreshMaterialUniforms(ye,B,pt,Et,b.state.transmissionRenderTarget[v.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let te=T,ge=0;for(let vn of b.state.lightProbeGridArray)vn.texture!==null&&(te.textures[ge]=vn.texture,te.min[ge]=vn.boundingBox.min,te.max[ge]=vn.boundingBox.max,te.resolution[ge]=vn.resolution,te.intensity[ge]=vn.intensity,ge++);for(let vn in te)te[vn].length=ge;ye.probesSH.value=te.textures,ye.probesMin.value=te.min,ye.probesMax.value=te.max,ye.probesResolution.value=te.resolution,ye.probesIntensity.value=te.intensity}es.upload(D,jl(Mt),ye,Dt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(es.upload(D,jl(Mt),ye,Dt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&qt.setValue(D,"center",k.center),qt.setValue(D,"modelViewMatrix",k.modelViewMatrix),qt.setValue(D,"normalMatrix",k.normalMatrix),qt.setValue(D,"modelMatrix",k.matrixWorld),B.uniformsGroups!==void 0){let te=B.uniformsGroups;for(let ge=0,vn=te.length;ge<vn;ge++){let nc=te[ge];ht.update(nc,Re),ht.bind(nc,Re)}}return Re}function xu(v,P){v.ambientLightColor.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function vu(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(v,P,G){let B=wt.get(v);B.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),wt.get(v.texture).__webglTexture=P,wt.get(v.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:G,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let G=wt.get(v);G.__webglFramebuffer=P,G.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,G=0){K=v,J=P,V=G;let B=null,k=!1,ot=!1;if(v){let lt=wt.get(v);if(lt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(D.FRAMEBUFFER,lt.__webglFramebuffer),gt.copy(v.viewport),_t.copy(v.scissor),Gt=v.scissorTest,rt.viewport(gt),rt.scissor(_t),rt.setScissorTest(Gt),W=-1;return}else if(lt.__webglFramebuffer===void 0)Dt.setupRenderTarget(v);else if(lt.__hasExternalTextures)Dt.rebindTextures(v,wt.get(v.texture).__webglTexture,wt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let It=v.depthTexture;if(lt.__boundDepthTexture!==It){if(It!==null&&wt.has(It)&&(v.width!==It.image.width||v.height!==It.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(v)}}let mt=v.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(ot=!0);let Tt=wt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Tt[P])?B=Tt[P][G]:B=Tt[P],k=!0):v.samples>0&&Dt.useMultisampledRTT(v)===!1?B=wt.get(v).__webglMultisampledFramebuffer:Array.isArray(Tt)?B=Tt[G]:B=Tt,gt.copy(v.viewport),_t.copy(v.scissor),Gt=v.scissorTest}else gt.copy(At).multiplyScalar(pt).round(),_t.copy(Kt).multiplyScalar(pt).round(),Gt=ie;if(G!==0&&(B=L),rt.bindFramebuffer(D.FRAMEBUFFER,B)&&rt.drawBuffers(v,B),rt.viewport(gt),rt.scissor(_t),rt.setScissorTest(Gt),k){let lt=wt.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,lt.__webglTexture,G)}else if(ot){let lt=P;for(let mt=0;mt<v.textures.length;mt++){let Tt=wt.get(v.textures[mt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+mt,Tt.__webglTexture,G,lt)}}else if(v!==null&&G!==0){let lt=wt.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,lt.__webglTexture,G)}W=-1};function ec(v){let P=wt.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=ae.textureFormatReadable(v.format),P.__typeReadable=ae.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,G,B,k,ot,yt,lt=0){if(!(v&&v.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=wt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&yt!==void 0&&(mt=mt[yt]),Array.isArray(mt)&&(mt=mt[0]),mt){let Tt=rt.getBoundFramebuffer(D.READ_FRAMEBUFFER);rt.bindFramebuffer(D.READ_FRAMEBUFFER,mt);try{let It=v.textures[lt],Ht=It.format,St=It.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+lt);let zt=ec(It);if(zt.__formatReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-B&&G>=0&&G<=v.height-k&&D.readPixels(P,G,B,k,nt.convert(Ht),nt.convert(St),ot)}finally{rt.bindFramebuffer(D.READ_FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(v,P,G,B,k,ot,yt,lt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=wt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&yt!==void 0&&(mt=mt[yt]),Array.isArray(mt)&&(mt=mt[0]),mt)if(P>=0&&P<=v.width-B&&G>=0&&G<=v.height-k){let Tt=rt.getBoundFramebuffer(D.READ_FRAMEBUFFER);rt.bindFramebuffer(D.READ_FRAMEBUFFER,mt);let It=v.textures[lt],Ht=It.format,St=It.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+lt);let zt=ec(It);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ce),D.bufferData(D.PIXEL_PACK_BUFFER,ot.byteLength,D.STREAM_READ),D.readPixels(P,G,B,k,nt.convert(Ht),nt.convert(St),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(D.READ_FRAMEBUFFER,Tt);let jt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await fh(D,jt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ce),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ot),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ce),D.deleteSync(jt),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,G=0){let B=Math.pow(2,-G),k=Math.floor(v.image.width*B),ot=Math.floor(v.image.height*B),yt=P!==null?P.x:0,lt=P!==null?P.y:0;Dt.setTexture2D(v,0),rt.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,yt,lt,k,ot),rt.unbindTexture()},this.copyTextureToTexture=function(v,P,G=null,B=null,k=0,ot=0){let yt,lt,mt,Tt,It,Ht,St,zt,ce,jt=v.isCompressedTexture?v.mipmaps[ot]:v.image;if(G!==null)yt=G.max.x-G.min.x,lt=G.max.y-G.min.y,mt=G.isBox3?G.max.z-G.min.z:1,Tt=G.min.x,It=G.min.y,Ht=G.isBox3?G.min.z:0;else{let qt=Math.pow(2,-k);yt=Math.floor(v.width*qt),lt=Math.floor(v.height*qt),v.isDataArrayTexture?mt=jt.depth:v.isData3DTexture?mt=Math.floor(jt.depth*qt):mt=1,Tt=0,It=0,Ht=0}B!==null?(St=B.x,zt=B.y,ce=B.z):(St=0,zt=0,ce=0);let Qt=nt.convert(P.format),we=nt.convert(P.type),Mt;P.isData3DTexture?(Dt.setTexture3D(P,0),Mt=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Dt.setTexture2DArray(P,0),Mt=D.TEXTURE_2D_ARRAY):(Dt.setTexture2D(P,0),Mt=D.TEXTURE_2D),rt.activeTexture(D.TEXTURE0),rt.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),rt.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),rt.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let De=rt.getParameter(D.UNPACK_ROW_LENGTH),Zt=rt.getParameter(D.UNPACK_IMAGE_HEIGHT),ci=rt.getParameter(D.UNPACK_SKIP_PIXELS),Re=rt.getParameter(D.UNPACK_SKIP_ROWS),nr=rt.getParameter(D.UNPACK_SKIP_IMAGES);rt.pixelStorei(D.UNPACK_ROW_LENGTH,jt.width),rt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,jt.height),rt.pixelStorei(D.UNPACK_SKIP_PIXELS,Tt),rt.pixelStorei(D.UNPACK_SKIP_ROWS,It),rt.pixelStorei(D.UNPACK_SKIP_IMAGES,Ht);let qn=v.isDataArrayTexture||v.isData3DTexture,hi=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let qt=wt.get(v),ye=wt.get(P),ln=wt.get(qt.__renderTarget),te=wt.get(ye.__renderTarget);rt.bindFramebuffer(D.READ_FRAMEBUFFER,ln.__webglFramebuffer),rt.bindFramebuffer(D.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let ge=0;ge<mt;ge++)qn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wt.get(v).__webglTexture,k,Ht+ge),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wt.get(P).__webglTexture,ot,ce+ge)),D.blitFramebuffer(Tt,It,Tt+yt,It+lt,St,zt,St+yt,zt+lt,D.DEPTH_BUFFER_BIT,D.NEAREST);rt.bindFramebuffer(D.READ_FRAMEBUFFER,null),rt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||v.isRenderTargetTexture||wt.has(v)){let qt=wt.get(v),ye=wt.get(P);rt.bindFramebuffer(D.READ_FRAMEBUFFER,z),rt.bindFramebuffer(D.DRAW_FRAMEBUFFER,H);for(let ln=0;ln<mt;ln++)qn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qt.__webglTexture,k,Ht+ln):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,qt.__webglTexture,k),hi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ye.__webglTexture,ot,ce+ln):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ye.__webglTexture,ot),k!==0?D.blitFramebuffer(Tt,It,Tt+yt,It+lt,St,zt,St+yt,zt+lt,D.COLOR_BUFFER_BIT,D.NEAREST):hi?D.copyTexSubImage3D(Mt,ot,St,zt,ce+ln,Tt,It,yt,lt):D.copyTexSubImage2D(Mt,ot,St,zt,Tt,It,yt,lt);rt.bindFramebuffer(D.READ_FRAMEBUFFER,null),rt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else hi?v.isDataTexture||v.isData3DTexture?D.texSubImage3D(Mt,ot,St,zt,ce,yt,lt,mt,Qt,we,jt.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(Mt,ot,St,zt,ce,jt.width,jt.height,mt,Qt,jt.data):D.texSubImage3D(Mt,ot,St,zt,ce,yt,lt,mt,Qt,we,jt):v.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ot,St,zt,yt,lt,Qt,we,jt.data):v.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ot,St,zt,jt.width,jt.height,Qt,jt.data):D.texSubImage2D(D.TEXTURE_2D,ot,St,zt,yt,lt,Qt,we,jt);rt.pixelStorei(D.UNPACK_ROW_LENGTH,De),rt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Zt),rt.pixelStorei(D.UNPACK_SKIP_PIXELS,ci),rt.pixelStorei(D.UNPACK_SKIP_ROWS,Re),rt.pixelStorei(D.UNPACK_SKIP_IMAGES,nr),ot===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&D.generateMipmap(Mt),rt.unbindTexture()},this.initRenderTarget=function(v){wt.get(v).__webglFramebuffer===void 0&&Dt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Dt.setTextureCube(v,0):v.isData3DTexture?Dt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Dt.setTexture2DArray(v,0):Dt.setTexture2D(v,0),rt.unbindTexture()},this.resetState=function(){J=0,V=0,K=null,rt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}};var Kh="data:image/webp;base64,UklGRrZAAQBXRUJQVlA4IKpAAQCQGgOdASoAAgACPoU2k0mlIyGhPv4fwKAQiWwAnTKEen/D/2v91fYJ4v6QfPP2P/If9L+9e6jjO6w/ar0DvVP57ze/3r/yf5b/X/AT86f+P/J/v//1vsC/Vr/q/4X/O++L/Y/uN/zvgb/YP9z+ZfwI/qv+d/+/+i/3n//+ZD/0/vH7p/8J6hP9t/53/+/53aX/9j1F/3t9X//1fvN/6/lb/tH/V/dj/zfIz/Uv9P//P9r/vfgA///tsfwD/8agXut/V/2jxD8rP3799/0//+/3fGOiEfWv4f///5/tF/hf2l8R/kX9O+wR+f/23y6frv3G7njXv9Z+5XsHe+v5D0Kf9vNj+X/+n76/AP/gf/F60+AF/g9QryhPre9P37N+anwKfth/+/+J7eX/////xf9J8v0oqWXRZFX15di9/o6gXqMF0wz2HQLXL4CewO4yGb2yqn3lYiEMMuPGV1LRoBMvOwlt36QAmYQCg/RzN6KepatOXwR2hor72brVyx2f1wYySM8POTiCDu50kXY6LQk3JREeZYRxOtcdQDn03STxTHAaJfc0cBLCr/59Og7Ul4r+sRrh2VZcIMkdTQAPwQLZwwAyg8uQy3vT2Nn2NbY9vdHnTH7vhBgiAX13BlWjYATrc3zcT8pP1Xu8aofD12lo+P6e7sPiCB/sk6TSOWsofOQkx1KTorfZD/ZSq4dAfRb0f/3m55Pk0+C/LshuNPhJTohuyqiow744+0eCl247gEYwA34HceyAwl5owPHxxO/XfsBU1ywaFYXJrWJktj4r2TSr3zQzZAjXl81PB7VqKi6YmLatCc4F7D0YtD2qyl52zVzY7sjhWtCQrZL0qPq9lTbRF/exWMlM+N/Vpg1wczEB+sc/jMNI+of4+12xvLOTadreEXeyeGri6MAS63tj3JK35F8XY60xrb3SV8wS1eekFBt/Ar86KTyx+J602h3KQ7iQdPcKpcK4epiuK5cgpUx6fZIl5Z9nnXCUXRNyxJ25Q935QCE1oiY5aBkc9jC2Q7OkdNzzr1f0T2LhhCI5lv8jS8AfRR8/L0SqVJOU9V5dbuldEX0P2PRiNQzU50YxxSaOCSsiGcwSuLbpH5KVW5uZG07vdNHLMxMJyGyImsIcIbx9znpehMhjCotUi+jwC5DwSpWBVteYXFkykDk1GIbaL5i5RWplBpVIQc4cZoc3XQE3Rqk26OrabitIKVfdYYuO8X1/Ygno1KTszxfGjQS7eIricD3VAShsk0sPlfh5EGLoSuXffPPz02IoMZxHZMMqDBcysRtXXyggBb81b94Q4FECu86Epo68cFKYXUihJ/f2vxVC/NdweaRePZeqPRWJjof43PEDZDuAonewR3NIfyRFIBonzNd8x/CaSBalWIlVkLfW/Yue0mSlesquTVptXh7+bo5dlG7Gm9qSOZHe/J6F4sm25NQ+DZNKCyeNlNm7bL6Gyr9AHtV0ghQ8KMT9Ia7bb05/8Phz/LKUmWHVRvtSZlQcDAeqiRLDc7/c1UZRJi3cJI6HdT4dQDC+XqhGv1SQAmKNW1iUWtSYoq2ugzzDKMtEHUWOoz6v0vbD8s5gg59DOwx5859832xHV9G2tdtn+X+Q5sLwQ+9pjvC1tva7ef2ip8hCOX7Bnrulp77t/Z/Rj1MF7+guuHrLawiptyhbOQdK+H1RzApbuwjYvrVkuaJOUiJhPW1m/aRT93Bri9XUr5RKCVBJfD4Q2q7yQOvoNL/WtLdGSFSaJaRLufW3sezlrqCf00c5BgWT6r9/MrBnVBzlAWOmK7AYgH+HQovX9LEtbZ4sv4eMKMDRVGZC78pdaQVJbKKN3DLRIy84rvhA+cRRPZ5rq68lcZ6V77IoUCAOoYxKGBztPwPXPBOHu8CxndfUsnJm/1rm8TBTdxc1IgIfCPlFsxyuGe7SMXQDrSm4vCnZb/b9nEdgIrZKfm7+zcoFzN1/eKiW1vp3gGrds87Ag1ZdVv2Slqco/xz4W76Dyigs1hRpX1QHz/rKTfYm/S5TOjLWiQ7yeMjTKvV0xhqaw+1SpPVBqOLiLiXj/IW9PvYsh/ssfKn5ITvUUW0rGqzWiTAAcUPmwFHwzwpwfrkDF8F1hmILLUuRYJA69VmBrqaiALxnLvBBooveVWLW01JSyn/gA86gAJQ3UH5uOLzqNY7LHS0KZXE5c+bBQdBNqjKS5zOoX/tFKEmGMk6ppjnb2kL2Gb+plWQzle+X8ypUcVNVE+OlQffzsojw2DSBwzffBVfh2rAeFTugllBBkNZVztYeYfp4z4tvTM1ixDdl4NcM7/o5IDR5aFWHfkjjjvd10fpTk7WCH6NeQfBfOMo/9qO6SDfq6kM3C04UvHP0oPxgkPPf4WOn0jw5sKBrlQsjueH9HizK4MzdO5GsGH9Iqx6++gFQ+HMy0zf6Z9CJA/b87aZre8/TtEltbnfjol+YYyggOCvCY8cJg0jlWU3hxnAtxExkW3rofWfQ2RZK3dy8MgMhtAZ2HOKFaHJFvEfNpofyzJLHZOa/Nvd8Qcb9L6wtYPgYqIWrh48pb/aRRXTJpMaGPzgy7lk8cfo1FGhDxgY0I4LTK8yK5VKUpLF6jMtHWzL2mwEXzBQxr0K7LnfebeoUAbUvRH6Y4F8+B5F0hnHLA4648BLM1kOC4gs7BqtvOVD4eAkuo/L8Ni6eNIHp4Uel0yOLi4H2hOKB8K4cOXv/pbYNcyD7zY7C3YsO7v9ni8qefrEtBIxX9ZekKnPqnbqOlV/9/VtCJoUOeJVaiyJYrL9/czHjuCYeS/gXHItsD64JmtIY6/xX6WyiAF+julIo31nnDRbEqB5Teeoj7qHN9w7yv3atklwzSO0AqmF/H5Hi/liKX3Nk57GZKoNCzdQldEEro6y5N8rStKTZYerMXBSUQuLsRY+sH/KQR1BC4B61s7c+1CbINdtbe0lyczS2DMLQJ6XDXswwQWCdSq02w+60TcEh9dQMnsqjRnptpHkRpVa9HT19fcQQMk9SZ5xY/khyWPP+X6NhkyEgGEQZ28ZhjOjJrj4jzX9oTHz/u2bXHGH0ke1axn28WE8uwawshPgvEgoUu1KI2G2fslIMY55ogQeTLpwZpMc1nyO2p07j+GGwc9kOOeHu6cd89AkzptYshep/U9PO6MlU/xQ/JKPuG/Sc50xJN9LlXFaWRWi6BxiRzrVlboGJNVL/kxvESCqNtEA/A+ZrDiTgNMaaqUMNJ9omQZhgbwLf3IKCH/P7D90SXhowYuLiazE4COeXVEUcwWt6Y9V1cL4nbAAd1uUW9KhwbjFu25C8SWYrxu/2MynCQuU8dPEAStnhFjE0z90C5ZZH6L/bz1REWyy+W/Dq3vl1ttLPEY4merupJZQjAHMXdMENKbhr5jOQBwDKs9SkAEW2Kx4cjUJ/6bhWiVhTfKxDrv3g1jKwBsj/7HrfAHMmjsf5NGdG+7JE1sWh0mFDL8Ttpe7v0xVcjeVzgQlSG6S6EYB4MwefxvHow2FHLjDGiTm7uX65RBRIubUQTa7N3Jjeo4czjwJw6eeRcM8xsg/h6oP8s9UO1/5XQCeN+i9PIX6emUdjbiglVk+X45yAxSzOs0SQl85Fd4fj94sRgE/yxPh7oimrUL3+a/FtGkmXVYh+zk+1jRFJf6net1m0RtSHXL8qdfw/AnXOlhb4UAwFH4PtdfDhze2fzTgru97UikRus8d0bljsm0CCkwyNRtSY74YdNc+hvH3r3bdQaRdWtpRnIl3W1sNQOAfo4uhjBKSxSY/mjiElbuPdMGKVdu5MKHi91Jl1k7CsdZchZNNlL/ZGcOpNxXP8tjCvyRikwtNUqYQSVXTexLM2bGbm0SAPxZiPoteSx/hJKFYnJ7YNS9d484/5OeROuaSJL2jSnIwKrr6ZBdPx5iT5JZfvDIV4/Qm8bx7LPsda7uAbLrn74uW5voCt44w7r9Meg1aEnYj/EPnst563wwJX0Le+BjqzuvPti7k7ScUiYIYjZJ6GPpXrUH0rsXUaTkHzX14whs1JuSy2IoJ0eelDtqMzOpSyON8qjH3GqHdtjOmd1/3JrjJnV8Seng/bgOeh3EbC1xyt+KpDfjSauoQv2cEWqkKsaGHc9pPGRTUi/vE+q+08PcdRJJTsY9nYfXzaAiTqPtS05ZX3XdFiSMQGDCQkywA2OJtJSDRSJ4iVUrDKuzWyKYRa35Lb0+RjjvuSVBoexkJmko77qYVkVmjM3yzVtkpG6UHZPVx13UqovEyz6PuGbIk8nH4arPh0x/gr+tbpSEtv+pcINlqXJHapHWjdQQNE2Ser3OxNoF7uB4p8vFSFYH3RrSc+PPjXca90yh/pJYfIQKlcuyraEcX9C/JDeHz9J2w9zOojy7ha5pUkAMCbxVgsNKBW0D5qJLCR+Tbh4VMn2+2rjL9Zl2oQ872U1jlKWs9IVO5VgV+gKMw9HRRHFyHetgGgwgDc8i9mQvyCsAc//7oAdn34N1hw11WT6RLqYOa355jj+SAajsYjzjBg9A/it4Uvq9A48/7ZK9UMsdc6asZMrnGye/WNbQCzXWhH64rq5EhucTSDhtBg14i5ThgjEposW/21vo0kXsskFWpiAP24lSTPqQeIiTqhA96cO+rSr37IhA4ajP4miCnvbrHzYCdOWz+SYXwYnr8d17lEDa9tptqurZlMdeTk7+UbCz4MqlNLvc+LUr6l6fapYsDIR0T8LlEEGcBnVo4VyZOxbgNJvJEWFDq9ktv2rhD/sEKfgMLVqo2UY+iZH2Bu7/jmGz6tF61jops7QE8/pf9GJdKeZTZaJT0oAk0W/TLfxbLXXkNQd8HjL10T2M45ougbGNNewob+dO28UDGfPylWFNx33/nxt7nIOQYDYZdgy1GgfNXXu9K8grap9NGeq7f3RaY7pR/dPk0ktjRAbYu9R6ThqGfCi9I6fcyvbw9h0IRlcm/gTnCNfYcFCHGtc9WRZ5QykhulHyKiyC4IU3JtzFJGQfWZmGBkj607M2EcShdqqUl0zUWHQx7IefFmP2e/Kqc0uN07mUmtd1c3+kbiUbcMeEa4WANdsCMuE903CL5R0MkLXrXr0kQV0QwPiSUzdOtiY1gIf/zdmtdaiM0vcexuiHVxszhWm1DKCqtxL+Yk4QQ/VpGjJSoqWji5EIouN6HdIVuLF2D0u7WupeXxwoBOUUMqnMS4gfcvXdg3R270gmk8XypFbwZL1SiHsvs7pjMTtnTbS6U4VVwpEwGENvf/m9e4KUg9RiV6iqUwCatUbfGGWFeANiNZFmO+Vs0eAxjKJDxmty/+EO4/WELzjjpm3Gf3ndHcsMMoZFafBZ4v6EN5uIzHH/1mlJfJ0vwbIkE+NdEurpvnewUtIbHcaXRQ0339i4pAaipjIvnFyQFm0rwsItb0d4CqbSqt+NnhKJrSYrOmPutehyqRx/R47ym0vQoqUF0ibKpLxgj0fETJUNxKMX4NCyLVxvI4pXJZAXzmBU4m+jmSkOD7htkQMKpmFFIRneWkzCn1YsF1fUjhKzEFkOspWXWsuL76UppA00yb95FWedOJepFa9hWQmZecR6OJxB8HVC+E+zWyYi2en3meUTRE7Xct4o6wu/2Jg2uzMBX6XuYdPzS4sv4YvuUOEdFpTZpWxwttk7evDiGsoRcHtHJ27Dnl9IbUGeBFSWZV5smtReLJ3RqqqjB33kHuGatwfbP2K716MWXUwHgx6GcLsSoE1iLfXnZ7ZIiM81VS+JcTmZM5NZoN3XTpX8e/44FCsEk92J6DwxGc7cgfjSKyniovEw5KCcJ9pKR6X4M8P/C3IbIbEAt13XmP5Egrhx4A0xfOWJtoGpNug9DsD3nv5ANTL7N2/bT4Ya14mSINt9P86uBk1oNPJqh+6r5gqEbE2k50vPhNEEiHz0a06D3IyK1GQyicWAJUTwz7jq2ll8fDSrdeYiDXmcx8kN7KE1j/Hj1oufeTaJmlWHCJx9N4zThU/YUwru/81qjSo9AIApiNANVyX/JHQrEL4XkbC72lisHEw5xe0MKm3pEbFaeg8yuI4YlN0enNzVzXn9MuZOZ0LDspjwJepm392coJzYAVDmGkWytYSZJHXzo6i6H6Lyhlg87sIt46FsKZwfk1luPjJqi5E0KedEobQf5tm2ckTxyrM/wLfSYghlAVEwhEiJ/riwo6f5y0fubHW6EtDEDxrU+gOwuTT4Kpgvu2kwtih1ux8O5SfqLJ3RnQHtAy5OwHP2jJquloBDmP4sFCivHYe1mQvqI5ZMZfx5cQ66fS3PjX9oxYvK8e4efJbpS3OkmQqwJscQAqlLXXv4JtKVs8W4JtDeEUtDNkLHaF0G/erqIjR159m4kHk6OM3AnZhK2Kq1r1DWzuwuh85utEooH6rrCe2PUcL0BiduhDGbjP5S0wYmzvjjdALfU8XtIwxAiar6k6vNu5pdP7aE++WQZfY/w7tA0SBrW8b/xQaznH395tOH59bx/NZPY6cqu9Q/caKr+UldoWk01g2URny2Li3puO7uC418/MV5IdV1UIb8pANHay/uXI3Vg/ljiX7jaq+n35WMInWcmU9VEksTlvCqC4juog+2khq6t/8HpdI+2OVC9IWYllWdfbUsp+sjAnWm9p2rPsIliNoa2WQ7BGteYcvVGaUufkPWxiJfOof8Hu1SVmAm6V1d0p8a8tmcpUcm3/spYuP9xoGnX7DeEIzs408oLnDvtZ/7i6oQcm8mhqJKayuE/i9jpaylyEapCf8vjwcyRBYtC5zVNJEqU+nFbX6SMGy5J00LXf29n6v766TOVCt2AjgUAbyMWFRkYe2gyK78RPNzep614PavD065tYqopJ0z5LvjbFPS6Dj3twoNpDrKGp0QHXJztKOi8WF3CgYbe3EOiaes2m89Lu9r5r6U2v8G3E9/sESqL4R1KOlmLa3mv2GY8ELpVIUW/J6VzZO5oJ73cqoQSlccLj65nv+Z0I2bdDr1qYUy9r0e4VwvfwTHCUTsUdAWo/mNpiFrK41CP/ZNxSKOOJtaCYCXmtPL+3IYRU+9FZjo43Osw+QEEnNE+yoB53fFU1FkiCnCF2j7Shx4aYPdY1+bq+wyaj48zhaTFxQbun4xI1Fyk/KEs0+mtvueDKro6jzu1HAp6sdA3Elyj7/jVq0LIDOt/v3r5zyWPf2NbuD67WZrAB1WC4QldSxz3JFSFJ4d2odmF9rA7nv7qO3MchuS9BQ/LGcOFXHgqlFuL9LX1F7R/xjp2ZCRm9tqEWg33XZCubuEe+AB89rJb2oHAe8BaBRyYtNBvIE3hy10Yn7E9hAHyh+pKIM9gBn02N0BFy1T5Q7rbFs3PUbmIHgRC3fRuUbqgap7boWqvU9aDfyvxm6+uOoGecASFD9JxjlJI4TU1qoEtCGS6l5B7iKlB+zmf+kAcJOtUp+f9+WX1Cgb1IZG1GSJ4SpAdQR+FIs1fW77sd9ETaDoMw0gdEhr/WJ/wLHWmPjtLc6UqYSDPOGDABwQDFk0dqWNKB/5lxTCLskH/EQiPTkD+ZhPp1Vdw8qFGGqeGI+CLYq80d1JcAqw/X5OZgKU/5NgyYXhPQQhdxTvKe/Wx1xwBZv8V3VWik25BEXQKIeZ1gtzQpQ8e/hXMSByug2iQqHFTB7RLupBZwTuFdXZdN/6t+e/8UtUmRawKrCHk2S7ikWv204O11Wle79qINfzqgYiZTZodlRmm3M1HWgXYMI5sMQHoP9CNP76wof4o9EXnCeTBRZzek8d63ybsacdiV7Zy7/abkzoSCkKnUlO7PsZQAFDH8iACbz8l926oQ0G5dDdiRhaeapV99lHp6MxWdG/O7nBqqzqiAYZslT/KgiBx+0S1Wm5o41mCKiy8SHQErTa4YEAXkndW4Y552RjVJCSbOEncoyN2us1Jpn5x5bRRq3+TeOAZA4YAOrYOJFysZG83Ge4PP+n+sF75GZTTyndrtbalwuYIJFOp0DMntPRub8Pr+JyNmhRvDgzJevheu1yJf342NSJF9QAWiFBa02grZCYuDUTbFC3+tyWMPSsFnHAfpQH9v7NdVlu5qVsCHnB2K4fqygzy8DiCbj4V0wdmtlAYqp0a4YpI+ewq70OOSBkMzJ20fmtEciYOu9d6+WnsGRwSph35bZNbsWgmlF4KmqP3A3eeDVosN7R1Ykwkdju3B1KkgmBBKZesDib91Z1SCOc1kFcAbOVG8ZWnVAjH+SDuBUfo48xnL45eiG7pZfR1eVbqXiyhXv+FSRpnXnQz4r4hlpGY+m4pjOxO4bHB48w39kdw1MMmWA/Tk70ibw+U1+17RVx9P2q0RVi2HMIUl+5/WgEp/23JuEv+RSsf162e29pe5QRoGC3r+Oxk1+mjABCfuIST2SOQfP1gHdq5GNsJlS9p+e5cgGJTdIYmirRQNH0fUrRpxM1NuUDZxsipokH2s2D8aWijUo9NQHJm78y+UpcIrf7KvQv6oHYUywh3r3Iv2JhhZ4LRVtg7PpF6pOMfUcAD+v/ybhf9oevdfS6m1KjQIJn0AaD5VmMYYYFY1oR9op2A9WlglwbgrldQ9r9EveV37Qe74U8719yeMd5j/XXeFrVItg/dNxzcFkSpO93s13flMB9/VPEUu66p4j7OSpuJeCpTTeArZMGI3fVPKsOoAWvqSeS0sLHZmMHzcKc22Z87TVMUHyYIblKE3v1cLsAk7g1Sqnegbs9pte5jAjHngqfGsfFBtkzpv1avhN7oXwniQQrdABSiPlxisScXqqLYKsdjO0uWhvSO5Duv2Y3ReyWoKGj99WNg4DZ3QaMkfQTBtNlAHwtL4rV4b2vHZsTIsgug62tj6ROpWM+IlKVgqciNpdm1NjMeGYHaR4J7pOvQ7j5BFLXeQVKpRGjPMGRxQyzhNqNvQa8WMX4cfEllintCDMsPkiCiWilqfzd5ddJ8BW5tZbEn1lUmqSoM3br0+PAkuUvVRQndIt9sChbHUQc913r/p2WcKejlARplisKHtUpztriGGta8NjYEwF/Uz9r11jR0ZG+KUP9u3ahRZ/XIuPuKcqP7FfNrU729ba4Y3baoPo80oeh9zxYTxsyX+kxV3klIfjnH8cWFveZrBNgnxGl5BK+608l8QbaJkvENqEjLk2ND7RjRX43/RrbJ1j+Gxf4HtiCSxArDnFs1oCZN/7LfUooZIPAmryCuKqJO26ox1goRsWMWaJGkWDrGFrBD7gAsCp4tlbrE4WRc0sy73XZ9PeMNCe/GIE3w87j8j+8J/echwDJCFb2z33KjY6dpyspoMnT/ZmI5EwhVXn9jSWOSjwsaNi7BcREZAZ8ipFY2PQxbboOg16jtSIh0fOPzyOx6CnUv3oTE3bgm99AaMfDBM4gzhTRp2A3kr9yxKKApfTvsFgsmvtIJ+FFaVwweNtLatTOrCQnmg+VuXWeMCA3qichdNH/7RtQNfXpPucIC4xIyejZC577ONlUagRAEAcGkJ1XKZILAmXRGVwQly2gjEuT6uMOADW9OY+bIFz8RchEvy4BhQeAdZKXZDT6ZX/JDN4bB+CSYQjh5hmDucQUdJtgYI9iJo4MRq2e8pWCy96cSZNNzh2UuolWHVnbvFlF5m+QRfXrteHfUOB7qtmLjamNfTjnurTAv9gIIeC1grFca8EWc76H6UWt8zpKiUgOOp6eOr1rjPr4HuHPJhAg0TwQFL9gaJ/YLJiGxPwS2Rv70gomRXHRLpqAvJJ0t7YHa1bhxjjeQLypE7b8II5JfcpoJOAHxDRGu9gH73C0wIKsx1YyglWCXu9f08nnJumzRIBlBSMa95rl1qbGcCGTVhuyp/dQau5KHysI/yxBOaq5wTCsT8XqGyGEGBF77UBhqoksVXNpGFy6rmEeLWcakv57FEgu2L13s2z/fCgFx65HsZ2HNPS0Igf2ZgQgnODyz1A0kYPpjLCNtkMz4hO5gXDJnKWG0XA2aWQG4K4QZmL7EvTFHxH2cthbBmZR2k8q9TW0wnCn4XNxO6jGihXTKQhKLknxCBU+tWKqyHtKxzkEG4cI5C7QrLNvbCvzLwgGk1ZcxO02XOTmwSFQLT77hjLGVX4apsd06PXgDEcVF7ClyYUCeln45x+l7DcP50whyI9ZZL7xRCLcKclV0Vfbn0LB+b8Ic0XzDvrm5cVaUis6FvPrN/38iofJ3zcKXR3DPL0vM7VrfbOTakX13Ry3lL6cpTE1KGaNAc+iwRe7nEeFAx9sXSL7AATWMAo1PHjmPlK1hMGbDXCdMoLE3RnWT4Vq3+XzkLAYLMdO9Ozf90u9ec2eNUhiMF8FEqLAoL5iWir2CVXD9ntrURjJbsJeLmlNg47zvnhm/p0NdpMgOu1H5weC28K1YHaQrRR/q2Qr0Ha0dshVZ2pM2t+oN2B/stddK7nchiAjPd8DDnqxmgBU3eUhdAFKZX5dDysYqbouj625tBPX5XQxOJmpGi5P8d6OMTSM2LM8MObSm2kp7pbc81BWqnTCmnwmz88CENS0pBYDle7G7EgTLIuXcEzJQwvNMDvtqF6XtH5pta/Q/8rzC40S4YAwq/T8qz/J509ZM1suqpoQEMg9AeqMdoqod7XAUiZR2vptTAm3+QxQ1k3hqVKjP3rMp6ZJJH98B6Es9n/NNMFmY/0YogIpEXsYe8pCUplWwUcog91oEfEoHPtQo4sXL4HMnyn0na2/pIYf+NPlUl/+2z1dQNmW85/5TFEV4/2TGJPG7EyS5ng8uz5+9qTTRgoMOOV85ch9rBphYhYwldcFq74cIWe/zYhMslRPp/9S+SeQOFxMm5GyPoD1umLp6NvjbsJCh8nDg9YIxf+byaIJYntHQwoRvISupGOndgR7ATgp1B6vf9hSfhVptZemSIPtu15kRJW+pPUHyiiSZ0Lj5/j3nOwnihVFbmMQRAbmq4lqVXgMBxg+nzEnHP0pGDl2rUgR9vw6sAilQdof6tLGlWepXfV9475h1lAHrBOiIfZVJYCqBoIhdXpYxg1Fvnfdw+t6/kZ6XGLA50Dh/N4+nM+bg/JUuX7kLAsJ+X33WLLDL6yrMbHaiC1VnUTNe2dzgoObLKsDiOUKMcnWdzfQph2kWdKn0FIALujlO5Ecphu/wscivHHMwJrvPt6uPqQxHiyVdZluF8a8n4Rq+LTfIxuARbvGFSsABQ9S1QBJp5RI38ic24f6YEYQAveFeAdyj9hpmaa85OLbxsCLSMyDc6mq3IQ4aJWiZQXghK3J/9hWFvvXWF6mLlJeTmbtL3fhlFJe+BmpnhfqwD6BEety7vD6aIaFsgMX8jIw4Ujg8el88Q/fit7Zm7cPgXK2hB4dUx+oC4zLaUxYVZ+qyruFnat+0B3iSD2HVPNfeYzkH3lXI0iNMTwGHF+tqb+dfxoJ7N57MS5IDjbZq+oQUicsT/gOpvQIee+Xf/GTX8lSP98MPkUp8jApL+HjSu9FpfdYzx8O+WnEaoGylgOwgo83RAOxK5oYlB/IDZtHsBlmZwaps2Bg4H3bNYvffhuTwTUooFRJ6wGpmcZGGl0hUvhh3sp3rTp89LVsKRPB2Imcy8ouKlHI6uKzkfUXV9cnMQ44KsEdxBvOCJ94QZSY4CtATIk9kZMZb2X2kr0mKSlFGyHYk9MdEAagE2y47n0Wsu5DTYEx5egU8iXqjJI5E8qSrYjd7Okx2oubuAfVtW07EWwQpRJI0V3vonxqAHgj7gE9hKhQGzTbNhjIFrgSqH2wt+c3AwRcIuItpG1FoZef+ZJhPKF9YiD/x32QlQSWypBiWyn8nFm7tbIfxKPztkpNsde9Tn4g3C9mkD0wzffiagZCKgwMM8smMedDUw0ba0Vb8vnxUynGjbOAeTNgR9KMr8Th5Wc0SA4JTYPwiQheCpaSgxbT72k4qlTxyobuSyWKvIgesj/v9TK2AyWMevpTgd+qzAV64zfowjfudpRvpzc0m5D03VjLYbhV2wxezj/3BwAGEq+OTy2v9I9mMJARaVb4nDBWKEgZUnZPX6xpsvq1f928rjj4cOObeVQ0cUj3+q0nYAISwjPgSL2c402QU+hy5UY0n+38JYn48qCTagj/UNnXRmtazX4zunlJQuMsBcpyXiiq8AGbmMQdTLU2KsXYNIP37lq0lU6lNL6aRhIqMxvyoLEKPPLYaAv9Z+w+Rn50L2P+QpefD3FEzQgMhP0+lTc6trwKRu+ClbG19r6eXd8LbEDHKVGVWx1jDSQlHb/z4gqOyz1TvX+avwEJUc2RriD5VPGm5VSY7rvQsawsgeydENTS1XnMB8b9NY2opdx6ytrJ61vhok1UT+1woFdXMJALmoH6RVI94k+r5bhzAAIYjPoqkc94KxjhUlDIs/IHlsSEdfA+1U7dRe6rIjKwpMsfVQHcO6ZiJiuyk9cZ2RqXMzt7X7ddQgHt47iV3vuUcWsmJfBDL1ImiwAzwabSrsW7sDYwtDbrMddbW5dYxYA/zURt40jZlR/UG2wil70i+viRyUIVrNXKmkjQnuUVKAMg2ifFRwgrf5LV1nwYp9UDx/MDfWfalX5GPD8VJJOqUJnteqzbzAb5EHJEaIkah+Pz2Rz0wCzdpFFXHqnRlXaPUCnt/7hQcjGtybYDCH4K1iGUwnFXXZy5MIHHYlM8n1BuSuWa9+J3rGB/oS8NebIFJHwCqHOgaUmGMIQAeJp8mskwrVsJfM84ZzA/f7RuJsf22DDdniZNGPSPanl3hv/2iqEfN2Q6+rrJzjVZmCtMGyUj9wtpyIXEgSYY/KJ+Bb+l7P6NvfUpNeruuAk2P7jJu/gWyX9ZFXptbGZ9acK0F8BSpb9Q0Kw9myW7xbPOMaQ2wJjqP8t0/iAC9U9XWulyFikU/TvTN29WzZmGI1gB5SqBCSjBfFBE/+8Cu80dnJtb6VZizCDGQjxh9sU/7oPelgieAIeXQKoqs8B16pVilk+EzXTot1Yzg7I+KcxZ2iNjwP1RSs4jJvitOh7HOA/ECCOHgGfBnnoufaIhr96E6yxC2aSyDsnS/eWMoPuLnXGwaM5rCzg1YuyuwoD99KpFDIyo14Vr90f72DXnnx9Bftiz6tpaYByKUB0DfFh1hdY07KeaBC1IoAIoce7gCyswcey02cjNbkwb+BrNTRWMFoAWoZzWm33bZSTfic1xwhF5DqGKP2lmC8XO2TKjVGCEUYP4c2B756/P5id3UzY4EjpRRxgafHITkNqQi1Zr55d7CJUb9C/t5FpCS346JWS9u3Rdkw2vgt8TrlDOtVPvyrLPiHznTRWDN1BCmI+FFF4skh9LhUHVT0XBL7L9ZGZ5dnJ3TNSwEMH7xXwWAdDttqQB9j9zt7ljR9Y45PpFmUTyytpZ9OyLEpSBh2/On3lWY+9KXGQkVLKcQ+W1mCM33zWY5Z9hRkpIJU1YUSLBIfqZGI+QwQn/S0d6Q/jGXvpYouJDmeqkFbCV6N73huTcAYEeKdyvH9jYsEe/e8ikkt/o/ISsbIquLZ0tBXBxmmhYya9PuKlDf5csNCkv81axFIwadI7lJP2MbiQb/gnYk+jFkPwostRvSwN4xYDJw4/wgPav94tSd27D1AZ/4awmuJP2ZYPKJ+PFli67to5nC4dxAtDOgiFRoeUPwJR8nvloyqa4VAO0SxZsnn//P0My0mqfw0JHRE0+cUzv3FeTLX7wyMHi0L3Dhv+jKmZQJrYlWLDUZfWd1hgX0cXuNwVINt5LIfOWA/AWmdd/pDF784/AdTvFq1NrovJj9d2K6gjoMsa0br9Ys+NYRsu3rhls3P+w84MnUnuZgQ/Jkm56tbgkb8fIUUjSA67FyxGVHXBNtZHpTIR8zBt5BvDJjODQ4YikPgWasubpyg84OWIDB5KXfVuywqoe7PBSQODJxsSeivB3A2S7YfYu8Uri5ZArA80Xe+Lwt0ixIMWdUBELalSyD6yUBQOzcWC1sQdlrrwm73IIBfsV96umhiEAZJG7/VvCvu+qX/RuH+sOwfG29pdWSRXtBiwnO0KY3VoU1aqH1mJZ/llzlSR/0Wgkqd7a45okaarQJqj6o1JNX+Na84c43DOKPivo4lx382R613jnLXmfzWeghgGVep/eSFT4/EgR2DUFYTKAB4AA5G/DqdZMlBCljd4JU//CL0qusqAKd+y/elRxsDm4DsTVnCx2NDNJMPdUzD8Yz3VDJX5o1fwNIKXOoieysonMrGo7MJDAAd/dwMcMJRKSgsB4Zl5NohqtB4O+lAGG1oUYpv8A5bX9vlR+zB7qinK8HAXXAe1wZVN7cJAhyx51agCPZ2+Icq8Nk64GSUvqPtDbx1JGOunVMfpTZBHAW8AhJNq70nAOXkkjFQFye7zXx/zTcLdqeXpZ/r96ZfU6ppjapor49wJuYo1m615UTftOshPI650abGsiXHJ2LWVCcU0ImDu56Bdn04A+ldLJB9UyX+8Rw/UjNHPf4jmWE/h0SFnbU7Zfe3+g059NA3LidJaoT99ezJeLXxU+zFgP0oK84PplQADw8VrTqA6RE+Y/A+IbLT1dgCqt1Io8oJed7oOP3sy7K/YV1/XFD85kmtkRE+d4veLT4qGFA1NBjDPQYte+riNZBuhZpJwpghE+BvB3Q2L2zgDpsZzAw3Cv2lpQ6mDrhwCKjZG8+X/LS64nqI1Me1T2Dj0YSGYmOhV7LC6AqQ6zrCv3OoSWtVzD5Agzoq7y2e9It43sq2EyBPAksS0+0DcZzAcL9aQe1d+tdVUOzUJWlQCFIkvuqdjCn17qw5I3JqjC3sACTv5G7T7LUvkwmKkQIXrH+Wu51OQoJao7V4j1USA1TiWLf/ANZ9BnZuyUuFK5pLusEbtJvwSLjOPvfxZr2QvDC28lbLz4jCz+GrqX7pZINAicAVm4DXgS/6+GgCKsdZuslR/4ylL4FMppBBppFwEB0L+eApw0c5mSlugcUPtr7RUmvE9bNVnhIAQB6VdvR8cDbeGLfzE7PNrierpYyZXJvFRIGgJfrTgXUSARi3zFk0O3j6WVcYQ7suxEPaV1u7vE207nefIECoSBwbcBjVx3fUQYkknVrGstge8gFX/4ky9o+G24GIlyPd4t/hwgbOK5L3oL7kQztPtQGoYy73lKBBN2YzRX3hvujkjAqW9JzyEwX99zv0TSZLjtZ3OZucnY+CCPbLqwXWynEFwJLIPWhl2pxkwn9Y+qxPlyzyj9b4sN4E1A42koMwAxTlO4AX+DvguYCNGInSyDm0Oc1kKVAvcJkXR3fy8O1/2f5USANhFWZA4OftssDWqSaRzT4rNFpelQSLL3y9fNXEaroZEKHeyr3aq3xc1XTtXBXZUwx1C4bLx2Y3MwlObgUKsfqKATM4dsyB2T6ihPA9ASq0eze3qVfdVx20uTn27o8E3JS9EvVFvDu11GIJ3QjNva1deLhT7ZVTM3N47VG2oaKl1husgNsmzPrN1PvRFl/0vGGhG4sL9t3y7udNYlaCRoN/xTbRCDG7YAhLO7mlL9Y8MFqAR2VV6iypLytRfkuzTBJkpmD5znhn8lBChcsHem4vTiSOz0cLUTVEg73emWh+xchWu1OrtTAtnfiyZo647zsOIy3vbfiCygUKSglfn17uwSk2aTFmL6aVYiRxJiSNVl1hIDuKYd2uGwVFWjAeVEwXl5k1Vpar72ISS9JjDl4R3gH8Hvwl5b07OjcWDq+kdpB7iA2GnfY+lO5/W+johgxkxm5mA5JCiUSvj/eY0rVekKgKBDKv54h7+ZyASCDCyDOowQBtk4nNS+u0n3twFP2xb0bu8zljulGYRywgaF8ovNP3Q4hGSWJrWeSP4zih9e9dx1bObV5/Uo9h7+RcTfP+mLbXA4uDrwhHj/C/sSRiPl1EPNDb7CHhF2JI7Dkf/cwjaGQXF6X7FoKt6Ojz3rGfvchumCCvvUxYZUrKxQZMh6fXnGUFrIt4G5/iSYvrmWkCGt3ILVCi+TZG8q8obXHdCnqfMx7+pf3JYVfQkFXSzEVX09yhNAITeP6xc78LwmT59Yjsmev0Sn/q1326ZzJbhyM2VJntJxcXkURzsupMJUXFhqv8GqX1uJxEHSla1Zhws1NRMYpUhg1mDpX3kkmlkPYewYnTMarvYEXy7ChYpiUJ8lUxOkxhkaD1UUAgZMVDFe+GhXbLIbdfAvFAbIjiDfgf7VY/Ce+7oZJHSQQDbho2llAdNkMbcnbJRW2FIPiJws37/1pFo9fguMTacKPKgfLmTGFuAXQghFwUR1VR4cW/YtpCn+PVe0LXzdMODSskhDtD+3Nz3OHC0R2dexo3j0GTNigc+G3M+FcC5KJGMeztsB8b7t2k0uvvoe69kfExHQcKaUrshJnm1ZnqaQpA9Yzm9OWY5YnJicCLyk3AYF898FcN5sQcdBCifXEM0BJQVzqz9umT8Rp2h9HwX62XmOx3KHiAJqzhbjdrlOIqEarVE1IuOfixYnrR850NkH1Heb7T8ylK5KSfqiSCE5zevwsnYqF8e1COLKT/yu0CW2/cOSC87neihDhzvdmgzLW8mr3sQdDQsxOW2n+d88MviLDINdR0dgzm8CXJNGNBZJdNTiASCix0yps6MumDpbL0AVnMEvJkxJfB0rsFFVrGUbsY8uBM60UxRm7G8IuMTO96mAFgUjEHUYTd8O14H1flEimn3D72RHU5FEYYuQur2TX0OJwh/PH1XqUjTTe6kFPDn8ZSkfKM4i1jcq8pdegns+xboAp0gBCFnNdRJh9msJyAo08e0qLUQUj8BJcnSxiiIEop+dvqJoqr4L2/b1qhMUTG0sWcF7H3qPH3HhwfsUHI1Svw6ZQfBNUzGSrhwAlcLN7x5Vn5WT8jwHMVKD9SybYdvpxANvdf5omc8/dgNrfi0GnjcnGhdGE5RvJT14O/CZDErqCJm9zmixXiztxuSfmvLsx1HiOFH5TZgOg838uLG0MJn0FJNKRchjHHHoRDDIGl0wuPnslGv7q7aatzoMk5Ud3evpbxLkc7NCl1OulkCZfqRFtqEtrmxZdB79wmepl9kWTr+LAxZ1Ot5VTPdEFezmr39HxbzlgmMhwzAa8qkzym+bHXZKyBYPBedIwXvArYRollwv1AXefKFOAjD77MYrypZodmOJ+/Uw0I66lvhdifBGP5XUAsTAQI3jO3s2O2ClU4oR++XRPCryTjafHZ1eGT8QDPvcRrcq+lhJAeTzo/LlSD5QdBDqamhpLl9/GpGnk/PqrNeozBqPxACorxYuQC2iH0FrUERwd9cGQIY74hEBLKUt2WgHU9olK+5HM7zfvapuUdTnAis/H4nBLjGq857L0MqqOibwS5YJYaWjZhteEZnK6F0bf6eLO1R1iDdYznuO4RWjMqu+oDAaOx85Xux0iOADpZ9GtNxN306TNkT43Me0ak9aSYgeFG2w6wouoBOzklvyLe3YqtrqPQhx2h/ZW+03POPG2G6LcQ+a0psLdhVKCTmQkuDMyvQD5H/SWMeB2ma2w7XkvXMlzdy6dvwy7qEiPLeYcy7lP5rQfiuSOe/1WK1tOl8CUAyItIwKMchh8HepX/p0mrhGN0s/MKcHKcNBCwpiuJAtOuH6yCAo3+8p1WsHNZjvR/bKmTxXeyOvOG5WssyUupSRIbBAs8si0kVbgdLJ9u5I7SxSyh9Gb3HiETNYPtAWUW8W6KPHIPpU3Fj6VuiYsWYFJdmLhdXdb+jk5xY6uMkxAP/6olYWai9YRUDJ25KZokHalEbdFbsP2WiFKhmvusYfKseg2vCDcT8BqDuX6mwSj++KQpkjN7nl61432T7kpFB1NwuEKuPhapJNIYnSCzIwxRwGRAePy5hCJ4HyOwJeVNIxB5gV9lrjznFqhkT7VTc6plA3LQJD4aPirjAvpmu/wZr30w0eqTduBiirlOLrgPhltzvMo/UWjsS3AQ7hPd7SH4wu7O4TYP99i/NYYY5g0BL0UJ83IlhAq6r0NEgBcoVv9zSVK40Dz2tWOxTfnhvWYDF3eL7M8i5RjpwPW0ISa6yOe1H8QA5HbgiTexP/mJ6PRrUXrtCR/yN800o688MvmwbRXZRRUPxPkYnZY762nKqge+EMkKahcNjy9lmY3RDip5OsQecjOhQGEcMbOdujfHFcQA4MKWCeqXAB4K1UjU+yVAVsPHfhEFcmgFb6fUo0d65gMH8lEGqAu0Hef9mphR29HsHeNUOpmAE9zujJHmen9D9b4dVr7Qz7T6likSFHNNJbRHneBkN5fgl6YXTzXQh9yV4Vp5l6efTiaJ8owKy8UeBnwoP+KPkW1wzabfMU05lYdOfNHRWktQJmXt9TU7UYOSTdJHYPoiv/PRhuP6Iv0jzhKvNAyS5vhbaSkZAbg6PNKmbOIs0XcfN6tWG36yCdI+ocEimcqLdd45rEwAKIkgnTIxCjZF2XG9lVNvD+NMuyx/+lYp8a1eOArw7QP2+qXfMWeLyaOts9+Hlqo8d2MA2m90/0NX8IFyzGrWTHPGIopJAwfr2fcKfqv6Vn+7NgqfnQPlpfPL7rQGpIPMlIdb4Iou0IVGI4MMliTSo6j3gCIvBRbgdeGAlGl1TH1Kx5XCXBWsV7BE5/TqxSDXkZhOO/TA57F2CJ0q4o+SlytHbbl1sQ3pzI9kVzw8rB0aLhiLfq/A2mylE1lQs/fVIUXike22Avjw28GsT84ZSbhWe+2u/nKQC7tPl+xxl861C3lbc427TqoIOIoEEl0yG0x0VYUN1NHc+vVH6WtWjJJtHew/J9RRbjnCgtNNPqzoB8BLH+WWhfgXm0U8u5t3TngupgUTZYUNUug1BiWKl0iCWsuclaudXzfTkYelC90UJgu5g4sblHEeEnI4jO63QmsvrJ7wQ3zdsjGAlX8OYP1SGRZrVS9zEevkbeWKawBc1ugk5lOvHkInS2f5jyaWDFVQqL9oj7XsM6xH9oGo61Hk5NLvo9bYnKPBd5cHX6ooYuy5SVFJyGuibUTBRn9V8lOtJdT7aL1nMHdoFiTHcjj9snlXDlF8xw799qzTMdF2+S3+T3yK5N+gQS2ykSj3ORgLRbLfr/MOpYWg/oVvfLNlzmfGAPQC5bYbFEvQo1wWiHk9riCIWfnG9zAtrCIxk72/dmqsB/d3fMbZaZCGtwbscA5P8UDF4N1NTrat9bKlxDOAOOMPNCEyVEmFBnaZuokF+LnzHlFy8oNiZvzLMjMKH867Oa5nOXz3+QE4PMUG7OBW8y/fcXt20JVrePfZoHBr6P73BXBita5+Jpq1eObFGi4sdM+gSlHDGxT71pJydg2uxBNXuy6rMoEHDbsgrgAQbhPeHzhUErazG3J68DgvpSOx0mKAGX7Une1E6g2VDRORgUfTsRP/3AqII1ZLkEs+wEG2S7ZwhMtHqhlqhRyuGKW0EfZ/wFpsQwsRhsR1Gz6GBkdIVAv52m2vJcqmlKs+MjSf11+bzJRuo9k/B1kfPKLdMxKL7TWLnXqIyhtiglcPBUI8294qLupsHtlfYeCq4o6X7WKxYo5VXZxknY6dOsSP2dBmdPxxDmWL2pcvNNq9VIQCEjvjaC8HaivmkEpgi8JwzV11CBoOABwetmfISA/ZiBGzSsEYZkIMmBBUNp109sNI2JUY42SOO6qBiG9ZOnC9A5YRf5EjOADytIAxFyxNo/+2RVKGRt5loQfJMXmq4xjAHAjjVdGR+4a4GxNKlmDaadx5orEW5XGr0f7gLSiouHeqJbeUcapt8u4bjGRjGCu4SAWuAYfxEw55rWpA4AWGWW6ByvVH745TUuKkPCzAXodtr+0MWmHtOY/M09wpjumo5gaCJq4heUAvbGYAX5Pl4yM13o5huFhfhNl2CzUPQpB6ls9yL9fi701B/+4y22MDjcuNVh+69aMly/iYTeN/fs2KI9PgD3hnrXdvkqs6QeHo5h/YApANCWkd1gKksvQ3oQ6ZaLgOp/QCtY4qe8ifVJ3Q9Y02RGdPK+lSjjqduZwxMvkB2CNLOAj3bAbV9GGV6N4uC/N0yi+/dwyzXf3lqTTAtSutMjcl5QngzIr82Btu8rGAobKZue0s5AUqNng1TmLDVS6jzwApBsg73XnPojj1LQSxNZ3wbqrkEEloHEiJPRVYkPpEKNd19AmbEWZ7zmDscrRRN2zX0B+b9ow6/o+x8qyVTzZd7Djqg+FQ4TODH9m01WH+hw+MUDDqokiqXKeOrV4fZwXKLUfpQMPj4TdPzmDHqE2sX0bDvwivRFgiCRgnRZH9w0rEcU1QWtwQqVh5kusLDfPT/zdjE8YWMQq4Rmzjtl+9tCclcsBhxjwFv7g9XsXTtrU6+rWeRFy9qdwpmf+X7b4yGKdlQ3SZh9RUuDJzMyjjJW8kFHK7cwY3ouDs/ZyCd8DyI+rsehCz6TETRVibmdJpdCpe4cChIjcaNVFjK/Mor2P6ecyF6E2h4kbHoEfEwc6+E03MJar/Adsg21yROBZjPe9MYxBdUXqnkgaRF3Fwo96+Nwqx2qf7Q+5Szs9BYpQwdzyt9e3VAma9lxPtxJ5Xvl1p0sVDvpiaka1GGzLHnAWeH5OyJrxz896d1e/w5dfDiPVfP2GYXqlWkkR0oyJmNBD65lE+KvgW2HxSdzd9oDPU5lrTyns1JhxFXnbSouaNy4G9UGHTZV4KyXU/J3JnFh2OrMum2P92zL48xm7HKfSz/rKzs/YLAmiZRdfkW78dIvBqdmMVYWMMRRb1np4i99u29phi7d06We7f4dn7rptemM6CKXhyrWX9QIfi9hwsx/p8G4owvXyWsA5DjrtZG9UaGzg5X355lcUWRu8MEoqOMLLiDs3ObHIqcc9fgaMfwJrd5e2l5Z+EAbzZggm/xCFjMycZusNIrH2HgeGp5agEMtIS2995nn4U0Y1ljIOH8DW6a/4D4cOZx9/MB73+nhV5zjY6xDqbP3O+B4f3ZSa8nTxOylYGlm1Ila9Karb8YGoARIYhTNt8ixpkRHhX/5eY8EORaZczJpvH14Fo0bxIWUob0ctQLI21qkYHjk1KuAg4muExnltx+UN5NhhXnNzWwzlRxXaPDC1GmPwUNWJhAXuKCFfow4ZyPS7xZsqknvGbvOhnnj7Z+HmKvaePFbN9VjI1cLT6HPPShOnFF3okdXOIkR5hpFze++OrKC34BA7uwVqgb3tGCfy8lF8F0yfLOqPJKG6N9uCIAUlhhNyWU9slgBUkvH8hpsdf5KBHvHZ6V0OOggQraa+suKXntG41WOhF8oFpP96YLd0ZmBbZx49uKVR8xTkLAtVuF3WkFZKte5RR4BUSfYqzdwTTzR6STjLDPPwlNgyjlIXdjiAoaHdplieAKhgR7t3k20F3AORskUN0S56gZC9UXPxulhlH3O0ofTeTsEwNp/bdvOO8TctosVN6O22g1uXuIBzTja/YxfttUzvySmGW3WHdTm1mKFo+PnadPvPLeXI3OMKs2hAhQOMzDbZvNIgGhDqJ/Ep9Dziupl8coMbP59ffLdeOOMgtRG8IDoUyw+11h5P1Y/k1IoJucN5M09sIJ5bVGJQclyoNppFPvHvGdjvs2xE1/Q+/VuZjdspo2bmPj/vxfy4HhxUXqja5nzeRdzocoLiyAYBq8C9u5zpuaY74DzBjGhFM8qBaTmyKat7RgnniuX/r06Wis8lYqjHdpOsKCpoy2xpC0YJe8PQ0Fgqh8M6jmYM3URlq2gF83Y+DaTxOKADjg0MIsiATLlZHvK97Fvo2EuKc8D8xwdvS1rNTlpvFv7z6ukwO4VodjXuhswzTg+wZ85wUApDJg+drZaU7D6omezSkgciRfEyYhbMeNT5cJB0ffDEu/hhaY7czPosfadfhkegmHUuLhqP0incjF7gQ9ud2B8bYW385OD0TgPL7pQAGfzakwulH/5r1KrRrZCa53/dldGBVbmIIyWPrwzk+1p7jkolLtgnJNEm8NJTI6uTkkna+qswarOl5sCueWQO06+ubx3HfAtQWf81yG10UuKYh/OF3qvBXMBg3GYEyFwL5rWIG0cv4wRNV0gyWjVoNaunHDjm81uT5Xs46wc0ovMqVyttfIQ6dyw227yqJwaSLjG3vqNFPIFrkKXd9nQPht32nrAxJwYkhdr0S+hXfdnaVSKBgBgIsR9vKphHh68OVJR+p6iKyqiNW3pMpbdfztNqyhNfNQjdGao3WgMjFzRoseqp0rJmbb7nj7erHC3hiYVVLt2PUZjPYAFaYAW8i++g9Gbpyf8xybwsAIGe1p0lJzxn9o9x4+Mmrjty/2XEkO6kGydGSnyB5/d1XFGVsg9aZLYBywEXB/33tSo+rylT/yBu94mJ9kIuzl8DPT+cytQYqfPwMpJLgc8yBzmuxdkq+C6ydrPigRFqcOZDyOgQxcChL4dvnKHMXLzm+QgBwIyUpkHC34ZTIGkUfK5BGq6cWAWa1TN2JdK/aV98jQB+3HVOKh826rHpyEpkq9NwNWOV/EwU22RqpS/JrYz/wRhqMHKIoGwSpI5NXoDxzPeCIo2bhinvP5U/wRsPefP6ER7m5H4oy09f8EeRz8kOgOh4Q9W+FORwGUMpNle0fjP1/Z0ILTv3/76guNg3nYxGpP60wDcH0fgBtFL+JgBUFOzPiSyEXbjYRwn4bxZwe4Ukq7MVDHM7Rq/OupacCcIY6Fbf1obexysHm52zUpreCFm0fzmBDwycs8gVOxAUD0zCxflRM5C7fCnPl2w0o1oDFWCupio9Jb2254IC/SnTMU3f2TWvZH4mGc/s28F+3P19fbjlEJtnFzSepS9N77Z2MYkAMa/XDVTkwsp15hZ8LcXQ3IH38pTJEgcK964zG0uffAytWTt8Z3dWcn/rJUJCtsjLtbXOpA0pxShdooOCdKoiLDMX9xJQrfZK5M+CD0g0JcprnpVW+rocyb6pAPegh8BvYEMKW5ibR9wN0juSOSi0Dw0VQis+psc5ySDpk+kbAvTHYwC6VYu3BARXvJAaCk6FUMamdQXNwHxQeZosTidYfAtvK/10DRvvTuwyojB0jUOSA6TSF4Zv+HmgjX1W/jI9xrOCBG7JaC+4B8rNWxmLA0HLWu0Mw+vXBb0AFl7mmJ6Turv8DdtpeOj7bKASXNu2PuKMVkQ16f0QSa7qx9WMvtGmfXAvSSO8zA69Hfmki5BEba4pSEpZzeIG9wCJpJP+FrTc2ORt0CgdDsLxEPCMl/8/v0GU5UW7Xk7Vo5PW+Dv174ge2sHlOMvrpuNs9ktLjnILQUSEFWjyEgN5o9BNwDd6cKSlVX/cUVabdIn7uLP80tOf85GUHqSxF6wJozc6GiO95pXDdKPiCm2XnY/CmG//qbAaHlylgnLgB75MkhqWbHyx5vKVtBCDQSEuL+euGW8NU+4ljJ+2JYt7yRGz3yKDbpAOdux2xgrwPGVMvu4rgptpJBgL+e5P7HZVlc0En1Ut7yvyi06O1/apwziKgQsYEp0IjP2FVKPDnVgrJLticooDfJSjGXvgcMKq65V+zdP+oQwU0TGRLCZ/vBJIUxxBj3PD0YOWTrk2gf4NTDKjSIUug4C9xM79LoJKmhuZTzc3Y6OZ+xx7ic5bc6PqOXLZ6JjzuCGA7IeR/5WKy8srGmGa6340k1c3XDtaQju08ZuQ2IeUt3sqOeEagY7DYZ1yuJELDtaiPK7XyQIo9hvBzWuf/R9eYYSp357cOvtJM+3nOn7VZcsRt5LTVO7Pqpj19L7I9aWx9TS710qWis2zmmy9xDPt1dS8n0UcgoaPzrn5NAtSaXO1tTZ76IaWHT39zLxxD/7XwQOZ0fJmpwByFgZj8lqv7Vpyyagzozx6fUsikqC5g2qSkG8yc5PQ6j02wr+8CGdKyxQYLT1uuHJUj5w+mj6vaO5XeLVzdzHQO4O7uVq8B07hZiYL82slC96q8o/q4b9dOG4hI3L3UtCy/nCnwlyoBKjV2nV7i27Qtvcya6DScX70j1Zra9tXjfGcjm9AeG6UlKRhq/jMdXhWWxGhki/RWIut+nBNxBRvQs5xW/xel+/yyvzkEWa+nT1yOjR5xIYPABAXVmYxcXuA6TvuGizEqJInMISS1rFYN6jnzOKJsqMOy7rDsXy6vvF5cZrm7JyS7I/lSOOTLJ/Jx8lMG85TrKiMX/tYZRW3ftbVvAXprRGdF1Ff8kglSm8ifRvk5DWWvkw7vbAtBwagFNeCL6g26/jXYlbVEHrVfJgXAs2VExqzDm4UdOi3g9bZ2v+MTP8+RceUGlCIm3uZra4Rk+QPmT4n5ft5KKXJq3R8vq+BvWmDGzchGZUE6VlhAvF29/JuXaZn6aAd02qN9Cf222XO2neXcXFauSpK4LhRSuE1NDFfHqB0hEUxr2lrhQkkkYwdTm+ci2j+H65nyTtTdlVSQdMARmX2OgNHlzMyAOoIh0xSWcThOZTjeyNxn3TdvIPZ/Nqws3ZgNub7qUShVVFU5pZvX8xSmtPCN74KCvfnAIjZV10d8KElgRZzg+whY4AyF9F7+3g+XVMrEMzD8kC/rQYdvpIF10Om2Qu7LJOImC9iV39hzk5oVUWKKRhL47EQLdvApccPGW9D5PmdfBxclRY9515lj2Ijr4/xLAerlHv9dh5/S3KIWwg03cQG6k8UdLzdPFyc5y+mL4M2k2Oxd5MnHMb05r3nKAUks4djGapJd/fqIOVY3TBk5Tguvy2K0RyM+fYK0cmBebawhM0xVmpCrp1fQuGfNu+R6bbpNd1fyWXNyUaZoOZx4J5J8lfMEN7QDSpCiIRrOa2xesz6vwTLm2yMi54WoHJ8X/L40BjruyrotvWxpBYn8MWUbf+ER7AUgu1gIQfVLliI33kVvbrgqZt4OuTVWlKbKNmOaPxXX28K9K4+I6L7gCkK9xBMHLIR5GhrT7+/nBtESTOwpZpiQkAioMAfUCB5mnjZND2sVHIRYfPc3LTIf6hsm48OWqwOsjtZR9FHn/cHiZ8QyTITSCglBgUJH9OSdWP4x42kAmBRu0MoSeCFyjzXkhMuzQbkmB0Nmk21eJwUQBYWEvL/LudQmiBVOUQakv8kxdRU+iyZnee6mx7kahQe9r9uw5mv0//TEKlKH9fwRU/fy2l4NMCGb7JpOVYQUlS41Fl+WlMz7Td51S27y3o/K0WgYTYw4rD1p8WeFcIisT6jV6GBV4qBsZNW0JMrxx5pXB3pU6Bh6Hcuwwf8E0Jl8hqwnYOZRym/f8/J+W/1w5SHmnTQOu4hUpY63SGSmfMM/UyXcn3kECR+Zrnslj8z3r7yTrhIglwtJniY0pafY+JcXDqkNZ9IAzVgixhQErvtuXCjFgNywFuUZrmyk8bCvS/1YU3gPfirhWUecjOTZZOhTNhn8dpOTg5mFNukWN5JjJNjDrgqFC7aO5cXyj3BVAnSIIBD5PsusbyzM7fryi87eZBwNhmVMye1WQ18QmXN/cQalanjhQXOBo78EFqqX15X9SqF4t/B1sjZst2oHzP+t0fUHkX3pV8JNhP54cK1wLFY10Ujpt0IdZVW8ZWUTdbtDa/bFIai1oBxZXicQc1fcDg4NAmkg49ViReNie7RRmTrqdTstyod98JRo5UPRqbdI/IALGIUY9VdC6EKUj5cSGelwh8FuX8bKLuNuGo0nyiHhqJvdshIeij5Bm12hGJ76qhFRd3MuLgH/31VYLFutwt8GcVYqEzy+UXAFs9CP23exV/4JGafLQ8lxYy3IP8PVQa6MUuVQcSDUW1OituEehBk42B/hOL7N8BNOsI3bs7eUHYRo1w1ijIQE/dEv9vh82tJphob4O2os7fw/3r5nUaeMTlwN/WcDo+7N3PXUzIhmKqchUgWBVJFE3WAqPnrYxMFBggHtSAlGTSGLZlP0rYc519n2KVooL3d9odIBhmcJ3F0xiW1jjh9mA5tvNhNEP97apoTPH28KMLO//PCKV2fkLMG6A0uQttSJLSLjMdOdCF7zWVwVY5CE4FrQ4aQIBkiReid1+PQzvhTUYLfotUTnAV5xWlifril11o/pD8tYDt8aQSr92t8V30rqXlTG+1cwNEmDXh+WLx24utBP/wJ3UGNAWx209+aeKrqdSFq13G/uic3V3CJjc1Jzt2c/J6ylYwUSg8Lq+kMgiJHqm56w9Iww8J5EpOnupgWhFkOjfjAV3Ga2p+Go1BLcq5lYzSPQ6foztY9s/D3QtT+ih6nIPl2josMQGgBHVAqo1qDVVFPhbwWf1b4tAmauD+0VUi5OAjBsMrbYvgY/b6tja7mbj8dHeLXuas6RH/vlVCJeXbnQYw6YiA4V3vfb6btZ5wN4GlXsnANk7LChHbs3VNxEt/l6/6QQqtBeWV5z6kk2dXh6U+xNf/AfcXFRbB2Ok3IkDDG7Dc4LhCMPo4RT2JKHdL0iWDHOy0sq1oIvqbAYkDMb+8aZaQ6byHYkv2OWlplroLu80DlkzZwb7SlEW6YcE5JIcK98Q0DW4yiafkQ9FmMu1eFfru3TuSluuvPwqHSssza+bicJvJF7hTh/R7hn4zzVXsoJMPsdfW1+VEYDlNp52pq/+dFcZuaeFUlJH+2WjlhrwsA14nYeiYAaCUAWMk5bAigPVnbaVL7iuOQMaMibjD/jxGVH6Qfcg1bEcQ1vj1TNRJFLidys++GS+I7ACPXKQAxQM/dXloEtsSmLycummrvnRw4aB9WfncXkagPyNQlmVe5rwFyXG7AXIknbjHbJxlaL9XBOyqqXR4jNKAWAXuunsn/VBJM/JnsG6bDSbSkZ9vVFaUK/wnFAvqLfN+xfEh/znF4Z6NEJP2oqd+KC5s69Kyvah4llbeYvb6vbO1b/AeVVzB5STFdd++r2stQSAXSbiiwBlchi4/uKQSSj5O6Y136kYFVWuSbI74Q2r+88GUqhZG72GbqVDG71ujBmA5ePLTywhVjKfKGnurjVOTjYNRnOvFXjBeamTv4G7tZqrrRISrY8JkJ0gGHfQ/hkU/SE2EsWhjgjGVv5CmNVENTJc6ptBn4vDwIuVL4XTNn3homafOsVbsbS92cMHxkzQBnP2AkexmIZrqX6ZVP07ZiADaVPKeUHHMPZgkA4mrXGajcBY2aD8/Pt/2IYh0jWZgek5bVwtBrHooC0dwKd4vb6ZMmk2F4Pa6t5RoNvZjk7PKBWYEa6atVZqo1u3QdKkdH/Iod3K8fD0T2GyL4DxFssZIv41MWMeZ1vXAowsrNtDk4eoJIfUL3nEJxXTQSJOo19I1CZoSlfWu7Vpigtl8eIFelLXAO3QGAtdag10/kwW/yW7UP0C2RcI4EIOfgdmAdUZ3t6Zfn0rGeRPfsy5KITcVKWVQMqNCQHRuspeGVvgTtvxSPafs+q5NDXlfeI+GNsqFaVE8WixVVoll0hOL9kwkYsuMMSI/cMu2I8FAHAOEG0GnzzipdoTYXPwVk3I8U6YByt5cd8/WQV8LM3WvjmBr8ENXSpIqDMyCJqqX+U6PhG35DjOclrncQRVlI0Bw3m05tn6YbUwifrn4t2CVEHy+i09bm+mrYAicqGnohFkYCEDqMTcLQfouM1a/ucIbE7oA1xVAAw62h0zASuRRkXXJV3mMH90Ob9iIiocRRfjAkfxMmQPrQ3ghTUKzN8oy0KZLw0naLdFDYcml14NQuW9h+cSAWY9LwZVEkesdzma/btawRP7yDhGdLmjIfQvUBaK1fGzwScNNWNScU61jnXj8lNwqTXzAue1Q2PZWM22ZpM8Indd/Us3Ezwq7dEwb/URi4qIlHB2N9dHUv5vu83IVA6n2Rt77WoP/4IzH4/w7feTu+CPvDmPEd3rqkKiidYoauPW8CzJA8xbxgWFWt0Y8scdOK4S86vjdZmMtIkgll2SwCMPGaIDNqmCTFvD9RQzj/y4AeDSah9OPInqk4aD3Db5ZKd1skcuLwYg0W8b76dlbw0uUxX4G10wl2xQnItZky5Z+GqGlj6YryDb4U0DviRQmyk8ibWwhbqerxkuwH7oJTS9EAONkuO+t1FoPBiV7tKrVOKaJqKCT4PbamD3X/3UJcRevCSFoeOZmqE4eAcO3lhD4W7+O3TZ7rh9/gYtLWTdxfNEgdVgafd2kGD/pnKdrYH8q/7HXXcsKQ1wCmv52QVy6jgCDMNevMe5tMBYlUJjQJKZv9Qw64k9uFAsAxEPepkqNi9vEVCfqRF1RPayHKtHe7yiTUyr/NRzphidn3XFtj76EKpwjWIDX5ngBEcElWa2PkWFzJFFf/KjRYfrH4gcpBUHqe2yipKvSUr0FL57zwlGwpZEOCpXVPo3mrpE7sxZIGlXUxFIqZQzLWXqSicVdW5eRNxS9uyD8KiqKA62OhLrROB+fRXSYfsT0ja+j874w6fogHiqu7ids8YyjWUqg+8Tfvazh6Qf3XVh+l5b1lkUBC7fyAVNE17TwQmSmK5TUtpinRNaJSPuEL23kLJcP45i4wN3MOKzMDM6mzIub/7peRh4YGtvOd9pg36jAJAKGjTJiJRN9bjl4lse/6cJLC1ssxXc86jaWql2YNYTQMCbbM2Sp/EWidn+EI0IGdAJzaQR/FFi/Qx1aBERnyWf5Sk7kM9KsdxSL8k0HhCfPb+3VRNP9AskmKXaiUkbySz+7RcEuXYADMFD6X+9DQlaffhkbjYo/zUVCu9shJdREpegKGxidNIF1nitKNJMu250X4t6UpT2fZH4fc8Aq61sZ3bkD/XHEpTKDg+46Od2fofPbH+mjK3yobjVXxtyk82gpVFSEr8ywsFLwORbOJMbFajAovylknuzK1e+qcds7H/Ekg+h7PkDXVRjy3dq0Aw88oMLfpNt7x1khg9px+xxRLayt64p6rw5H83Yl0N2PrJG8pMjhd4hHPY9+WX9yJP5WysKnKm81JIKm2gRbyGDHjdtRMQqTAXWLsksBj60kPIA+EbJt5C7Ui9zxeHK3JwoaS3OvwYsAZJ/mfIp6/xuDfQpZA/vgXnodmyfF2EOyLxwe4gpO96IIMUI+zWjxz/yh9wSJ7wpz1sJ8PTsfvFLuha55pNV/CBWbX9J3eD/yLReRYHT+pXVt1CLqMZDQf+g8l7jofH0uL4BOsrXpsYALDhyWVKLgCj3S5ZXtt0Vil2gBBcLfVcv/TKFSsCLtpbE7Am4mEZo30DE8oFWYBEW8m8DsZGsZgjo7UEFb/UHayE+G76FLO7L/bjvbYwIx3v/oiCP5ecdKnvbz0/+TpMmKpxDgcZ/kxl4nYuneylw3DOhgiCXNYgnJ2MeuvnIZoHbPVbg2if0mAT5NEA00N3sfpuM3ubFZP2drqxeg20XaRVR2T7uFsSpuEahqJlz3LLJf2o2rINrJ8GFLmy2OlfNLrhASiAkXYvvA4pjWLxKiB0zlVYcKJd/4sdEnuA+0B11rGD6Anv1p9vlRTzwyokm/E3CRl7PNxeEeK7grx+mIvc5lE8ngRcwnX/fBgmIaK/yxZB4sgletCm2M5Z+Qjn1L2eGq+qOOX7xXVSqV/F37K5K1i+cSEcLzcMoVYie3zeMVsR6cbNdsmQjWzQGavmFDHKPKeLxX4QYOC/Z/wDpQh2WHCBeWE8BodkBYiIbnUvI7Ub0vnfbiHqZWJTbRVfwLMFqWZeBwXfrDA5FrFnOogztxN6pC9VW9oGXqp6zVhsx+ERhzP0jKCrLXpBUt903uFHqRe/4JdNH4oU+WfWYwU7SZYIxFZgPD5Ejr7uwI3Z+D/+WUg8w9IInjMKBVnmtzVgsR/Nyk6/8OyyDcuwzjkT8ugyfQJhiIJzGT6wTqu6hsf1o4CVnOW4Yzg6YnGAzMNEcma0HYDpe6OF5qa2kyF20Y6RCN6YGKLzJ5ILPfaoMcKzgHZ66S40XHvfvO00t7rEJjlVQnKN6nyfSWosbVxNulw/Nr0vXkAyn3NBz3sHyHYJmppomhwBry9FbXnW9Ru/TeCssmQ4lXxtp4dhfMpZIm3KdLJQrOoJQGkJdp+4jaWam6JyIqmbdsU132cWyAXAYvPdiDUnrUyAxy+ZqUwJTTpxnSLWq31gslJz5gwXuZl7wFYZls68z9iSJI9SGcFq0NrgNzSj5MSDFw3Wryd7qqe2lv6ccTqjlizyaZ64jolR1t+WoWMI5bvtVWfm3ap1VVCajhbJdo1ErSSinJ5/w5yfc36rX+/m0TI+eNunJOaaqlBidDStDVTh+3I3HeHKOR1jZm75tFk2aDt9vYHLohAmg6NihmE5z1TLMyFHrbEu0p1a7jVjRxO1764R86MHZYMl/8Xm8Kecv6NbFuyUaDJ7Vcw2MDacRxWS31XFKhcWZsg+aDyxKOmS+2AvvYm9NZOq3NnyJ9YjgW4NtyBW9Oo6dj+cPZ6it6KtYCkvmMIqsNOOIR2HWdD3oFYySDeVOQ5lfPtlS9sfRaStbhvLINowcGi7feLd0O4djC7aMXhkTcWMAD2zzps4j7c2UBsaZAAZsaNCHt1FfEoXKEzWTuxdjon/IOdfxizcmDUhtp0z6k03DQaP8Qtye6mjQL1pELsqDU7O7pQPKE4oHXRjU9CZfcHvR2xCjEf0dIHNeSKMlUNLhYytNcdFpMWVndwa9LO0wRdigTr8KzWVLLOVqIp54cojf0pulwQP6/jFfYGQWcsDEyHT8aDc6YbP6pyz8EEWNoRtMJzKRwTuL74rbjj4Nz3+P1U1UhKO7B5qbA9Xwgq8w0B+fZC+YVvdIboS3mJ8YAQ3yh8nTtVBOK3XtcaM/IO6H7xULCgkJy1G9wKY386urkAQ1Kzef3seGjMnoVPj7xbu7a90XZv6h0E4bjsFaAAc2Qo6wGQeDhMT2rGSQ2tqE5ZHuUNMjwg3c4cfLOKr6gfxmSder4m4SH6zRuBALLOk1fWNUyjBvfXe/suLwsCBK2OxQo3TDQryd2XEUyTcGZQqO+DFEuOwcGlaU9dwIby1XH/WM89Uj0eZCVs5Q5MJUUwmk+eYp6Egw+E6KXGasoKXEeVdVejzVCB8Yz2MJKUXLD+y+lH2ltplSZjYk4mQW3QnGv3SR/bcRVogPTC3yReKk5jxizTtJauFFetQOWKtxTKk1KhPehvHLQutS5+WHBHBgQOgVVwnQqSKzKOvVFZgbYTjMv/1SDrba4T29Y9vETQC6mRrKiMlueslhSCcpPIZumy9rkskPsv0EXMvNJk+A/U+sxoHrUW7EzKVaDDtyIGirhw7SJhCfS3DF4qp+BwCSVKYWLCl3+US//NUZCCcFoScJBx3+1M3/4uy9DoyX3kwi6y8a0zyr2Lq2Ivqa3tjw435mjofLdpcJE9CPWTwQ37OIhyOrYKaDBttKoS73x9UbkXwvwkVvZX6AYCvUzIjhzEYDr1a1z3/uWqrUgkRa1E+F4CfHqsMLWXJTSCT5OPcsCRCP3TsdMifwa3H0pJ25AGXKr805eMp3lOVTmyjz5lMxq5Wk3gk16xRPf2GdL7BDdW1Tlvuq69Fzqg3Rwh0NhjpUHHYVBAO9BwQCqpQI3R/GmejHx1ohlUvXHlta4exgH6ByUVCr9TloAiHWxcDtLY7mhTVSw6XvP7vcOA05INe9jQ3iFGGSNKstT6YfRh3uiGSgbHZ0iHFvoDLY7sblIMhjGQy2CLBzgoNkGDz5IwNCPet00vup1Mqe1zQ4dVvplizUDneXF7DPipb4xeQsBWlsrHpXtbP89YDvfF6ZZOn/NrqA/+OeaKujW6Nkr9X2NfKl1r/8u5jYuod8fYKHSoLwkkXz6jeJJKp5hfjFKfAzLYbprqpR6HAVviC4xrtkVGPRsZSDHITH81fCZXKJOe0n5/b+jUs9U0FuJ8WMSeNRaAlCbHXixp94W40dL53wbc9DAP5c+5IGxToFCJv3A2YHa4VXuhjWZJFWCbj7Ocjm5YARly28EhgiJDVWPTJFNRrFfj+9EVpup8hmM7d1HxH44sv2XaM5F9A81Zhh1EoK+ryiO1NrnnqLOfbVam1Oq5L67EEVlbDFTFE0rLhy7AT2cRmpr1tPBObnJi+dRnMDLB/EGbWNhD0oJcBjVoayDycT04Oq5Elm0j9WjKYH/wlVIORe7qcDUJgD7sc765O0hTY5wKylDjOMhRPAVznBhioSGCnIfd2atvV3ooHu/sdLKJT/XYWiAou9/+6BsrMU977IHxwfn+huZeZjTICxKoE6YKGX98ejCnyg+K7s8h3YMIcVMCySyZCVfJrCTkB4kKIqdDhHVOSWH5emiZ+IOhFSJP4pAVabG+9W485G/mWQ22dMyzix2Uku8E+Yr2swXENczdDXZUGtMhHNAdZwl8TNIGdNV4VR6NczKiBy6vaTOaUyr9+zVv+OqAmO32S97GTMuYFVOITO/ZD52H6lPXdhzdj81El9lVMlXLoeeQEdNtddYXKDTWkLb9sACXqXCi1Rv9/L6NpkuG8WdT+V1HFf9hCI4UVwBAKlYbQuj0YvPZubrsBJjJL3LWlEdd0NpEwE3mD9NF3foYZCaVsj2r0Yf9uSqyGPYcnQlpxT6KC/7Yf3aoqczHy4YtJO5eUGjKvBkGQABepb4D8P0a0H8CVFN/2YWUS+9KMHxhtpDSb+r5v2VT1G2By6a8/DrP/FaiUldC/wamHg2dNRk8N/Woz4pSKSi4AOeJXlgK5MMZq0BePIAs8YOBhB4s31802+MxCK+HoddLkpRpku3+1hANoxEmieUTAzZ8Y2DsBnuSSgYNcwVURufRmL//8psPGMp8/2j5YMou2UOIZhbDC4SG4rYrxAP/xi1LLa2Dt1j1tr32uJH1LK5cJZViV+yxbcg+5QszPWp/CO1CIUBiroKv0IUJqhwRs2HdK/rjXROx6cokpZUdZ5qlxJtDOTbctz9rCCZnRrhhetaJPNzFe1WtXJVdgvcnipxNQqkFp29tSmU0ibHkjaFSoBs1k7Pvp6azaeys5H3Kbk6xUq0McJxFfn6LKSH7OP8Ob0saXuF//S58/XSjpoF4f2JroBqRJBaNnaFqHecX5fhzvOjcaQqM/8CQGS3fvqIxQK4oLDiY6tqVRcNn6XmqxKQoOQCkxP1dwHnqKAxtWsynhvpQEAjnJhgf093Zc549EeeXUi0VYW9NVzpehsph4a2RtA3xUXRLP//HndkB0oO3LRpGSwshlcyRL4CBrXgZb2WgDCztn8ZBCrFlsDHnAQuWAc1uyZjMTIz9OXIzf5LkfFxB2RIajrpG/Vi0DGFh4GOdzZw8tzcp+6VXm1ylU9fBUPPEXBtfQ3yrCY4KQn6dbHUwrx+u9248dHllY0nNt0ZYONPznTNIa+PiLGppJuiPwzKVjIIBHdH3J+KMNTHkVi7qC7WzMzIubYfEpBda1lfrGd/CBxEIdg9w6WPN1KgGdXUJZAC4IA8Lt6ajVO6t8j178k5wfay15dkif61PnGjPfHeOy9KURc4lTKikdT/QUtfCioBSbZ/Zq1CEt/nFqIAL9tgfekwLGgz82xRyYrRvAX76uvgXb4B0HJbZhcsF4WQl665FkxrIr/30jiMkDzTvsz4TiO4dzbuWsbhU0s6LN/7FFihJWL0elMmPe86CS5ejJ9lkhSIAWSu6LM2nEnBotziuUmuZ8vcOPkabUxAK2dmT/fJi8EkhmNRWxuBxk4gaojpjqns8I5ocEem5MPqxj8IvpQLl7CEUJuo1s+pj2DjoEH+bjBYgJZ/fU00mMQvkCwOTZ3ge3XzYsqPe89I2UmHn6QlAPeGd534sXK4+1VxuEhwROQP5w5Ezm/tjVFN6O78BcQP9ViRcRpUXvlSU8jPCeaO4OpouGr2e20T2CjPM+HJZI9OrUCfUMQ/GkbPgOfk3q2lyTTVSYbb294SLWh3ea37G8jeo0xDrKce0uCP8AB+Omg7g2To6Vus6I1nIrMUDO+Gd9N+g2jeFpf5NDrGLEeUlM3S/znNpFunpX+xOqInYxgL30nqp49kKHRNjn2S2xS+NxLRsadrVZ8e88oFWZHMCEtoQDnHN4CQc/maAHRaAuZ7TWXkzohH1PWaCwaC42sj6X4l6v5B1qK8AM2BJA3sj14tLzseiFVS84aB9AZsA87EAYHt94lh4IG/ef3hb43jjl3Q+Ot1RjGT/UUOblVgq+WUjbDiAM/8KjC4kJ0+/+UWkd4pYxW4orGQZNnLYGxz6Zm8OWxS9Fc3F7nnE2WgKaM7fGVbGnJSo/0pM/Q5sWsZziieV9x7usR7Zwndrr1wreJEA46Z+/UFU8voGDq05ZI6HRqSRNYJez6hgiALHpQahhuwsrvC3yPyy0136MgpbeJpzHIQCmKI53rUi5OZQbbZQG2AYiPR6mggI3n9DQyn/WKDcZpO19NKuv0pnwUiENGu+DiYibqpoO5nOFrVWjb4qdWrMW/t7URVHPlk+5oy88DATBpZXRGwzhRRsH/ObxQw7TQ1JZsdMTYjq5x/P5O6sZBqzebZ6M9GvQuay8zTIerjkuv5I+bfSaDnuxFlLNvXfyF43HIV8L6wrdXrGbVtL/lyTwAj1dftOEm4h6IaO6qS6S+fKGohxPhz3pD3SxWpYwqbis/m/dq0kRQLh4ylT5nxDuWRCdnaSitc4lB1nG5shMqRnlaYywJkB9P0iyfvsXT43/VFKcg7Kh/QorQr1D+WtLaQOmquUV0Ln/lAc6YozO17B0f/HyYwEry4NA5nGIgVNCc32SMTS/33YEDdMD30tBd970hzFVazlKqaxPsJPpsxNVIVggr9UWsrwB29kMpF5MtW/GVtqxuZ/1UWSdPsNV5KK1hTeCR+PI4yqk6Q2lMjXkffCKzc9mzHk8L71hVaXQmAzsKLMSQAnS1giu9mPe1MiQi9srzDtqxxhzoQFQ9NZIAVyywS9nn2wkmJQsPpobba/bDdtvjLDmkmhQzZ25PDCLXNXR5I5oMmK2cq+FMughF4jKuPEVTK558EPiA1mi6t5JOGh7f3MzSdZDba6jwOXBLyLU8fI9EzZ02HV4xtGUwQ3ugBpYjzWTkr4xElCSa33a6NxRIC0XRcxJ/sdkW12S5kFhtFF+CPp0L5/2aXCunatHyigOPhYRquEOgCYXtT+LCWkr9/92XZljIyyrdDwMQAwPuBVywlJiJZOsHpw7Wd/65qPQd7N0SnYd7LJXffzhZFVaUl2H70NmKpxgjtwXsqSAs3iwIxL9MM0KWg6RFz4kwyGmBev3Xq06WtRSyycneivLE6nGpww/m/ZTURJhYWhe4MBD7LOYIKzJqYG1RTHApwopRm3LkljOlUAE3uDaCGl5IVqmIGwThqYZxfw8vOW77lZbqSBlpowhM/+MWgCs4PjnZDQpO6YZ9rlUczOsVd8yMaS8IEK3BjdxPUmucwbcyjl8+evkfJZFP1Meh217yH2Bekjqaf/2bD6efU90IQrJSv/Ygqm5WeUGEeDGRBZ73WhF6cetmFtzaapcQkJ+k5J7FZXfg5B0Gf48T9oxeIE5nXO0QZJ8d2HoaOdRAR1yLRGEitp0HJoXRXYebDDaUhy+LNOhS97TgAXV6HRKapRkDaSCB6Oz6A86QF+0g+ySYbj+qC0TTb1ox89H93iFceU+Xg3J7BYGdX062vlNhK2d1UmttONIB2WdAe+0NMBq5VY/cDmBTM/JQzk0EvxH19XNGbVfIvpCtJKdW71fGl1qdw5OYV2aCeHwDF62Bxofu6Aa4TtxJeoRdpAFj2v/HPbRogEz0dqjBA8hCowPrakX0G04xSs8P/mmd69rZrL/XQAmbmoUvQ9g3ip2hii9VpSVQmZZK6UVkFq2iVBEUViOVMR0KUKGUSyYqGg9Nan4I/3vl9tAz7ABNM2ot1I1m/53oLEvVbbZwveBiqX4iKB/XwqDNLoMv9CN8dXfSij0lsQv81r+kIBiafY6JgipQTjfDH/psydqvXlloBGK70dqqfNx2GXJrOtAUGVXLGjuj9aGzoBTQ/qFuYQiYC4V9GNAQJRUdT4ngg95RVGxMQz0lkZkR3MwRN03tDjmdhOfZ1SYpfdTA2TMn11YKIzmBuU/gCHSWrowYTZMLGiodpl5e4tW+DpuzgO5A+9H5LADnOR6iHOmoSnaKV2hr3AZGp1e0PUfIrHeiSGFpg9vl6mB+CYhalNETidRmu9X9F6Vcb/RalPUAMoi8Tym1xbcTAKQCP/z103adxQb3sO4H+3UnF4rDPn1sYnpc7GF1yj+CMC4qqXfl0M9DcGn/3a2xcOceKGteWzQIZrOtoOyYZuNXbnYr+75pap9qCQg83Te1qlTidC7k6QI4vM9cS4DWRuvtFZVwcnK2yHa2QuFQYRweDfye8lCafn92BtwC9eTbK+mtcDULHeZ/n3kqyjkIrEWlOTJvwOTxCluFk21p+/63Llh6KX1JV1outKh6NOQulofjmS17gcVzYiikH4y3FViYtSlq7j4rs5pR6NzrQXGCANudCw4hPl9mkBrDQCvviEnES+320qJOj55/u94TzIaCiB15lYeW4Ei+rdZh78CJPAhEPwy2KytWIOeWkGbj+LAloUG5SChL4v6h2yUNQFMqce6QPq0j+GzNLB7dym+UqkVBLrd0wRKyjjCsDy/xzUQxzoBrOgTaaexJ8D1901P2GzS9ByeyLE5jXF0qCqH2J0sTGz55zdd3ZTBODWkDh/fizVhejJBWLLwe0IZ51JZfnaJvbTsAUiN+vqRN1MXKqeEDW11FUFa8/lFZIKTWjeQ5YgRMMWxk5/X3M40X+cNmEqrTtvQROtPZWgomuaXU7X2LspuLDi8P8r4I542Tn1skAQLkMuHfSNBR6IOX/2L5JIkTeT9ChVf/lU3dDKFLotPHLv2BRTSYmNsUhema18nwrJjUGHqcbN54m55Ze4Sokg8Kvx2Da7ld3F6lrkiDb+zT+rlYYPY0ZCHMSaXNGKcwjt1VSeONb9Ho0RylBLTntRo3IiyXVjf8kKcYRh7SU/b0F7ft+TTfRXWsrTER/SlSukQd5Ldgx3c/hU/89ablqINraKtKqO6K3WOqAO0ALSQO500YbqBDMaRu+P5RKdz/l1wXjs016TCaUCgFcCFQaR1nOPrFO3aB/TV1UdzWvpOKvW2Aqlz5pkDNNUmpzuIxiiOPIrTPcVQaahOZlU+XRR44gII9bprKp/PNA8OkgvujEwqx4S5zQo5fcR3IfgA4tW8u4ib14/8VXITuHDA0fKhGvorrCPPDR8IUa3EnU6lTl7ohWluepWFEcVX0kzFLz32O2lhgUgJVET895MM7vIlVTLPvl3RTX6H09VFpyUhTtyyqc/q0cBiPd/3Jm75IYYnA2zpQ/GhXJcvqckDhkIpyv/RkucdmTQjJNcSTPKHhKF2NYNWMPUOlUOQfKczStdxruagbstXUjCn+JeH8QfZ9opXHo3LBmv9d9WJH9rweoGxPWyIvMVrtCsVOIJPLKYz9XcVx7Exip2Wq0b/lDINKRgK0C65TkahZCVt1IRhptKyVL5VC6FYkn2mR10rDpUznwSD16MhcQrusiQb02HnN+RvyiO+drkPiDPEazfF5GXyH40Nk8FX9LRdPXpEdQ2lJSkSLWImNIGvR7oHcV4a7vnCtwJaB17mjBsRDdxilYmUEeXxmVHScQd4qa8uDmxTmdwK8F1CDjCEx7yhJ2ZH/lZFQRuEy6tgyzEvG9JqOW3BHkjqCGc4hk6hGkaPYTGsFeCQfskC6gFAX6GfOaUxBZrvMabeqc+J5jMjyv1WwVbh9ZZ+6VT/YSj7dlyFLaL1a8s/WTvm3GcPiiR11GqZnZcaKVYx3bs1Wb1fWrbfdjMKFTfWaNleik9ZnFFZgUBXRAwBKeP9zfGO90xxLSQp69V0kg35SYdQdpQ9awfTX+s56vaphhKNVFg+B3dAtqYm08c6GSXjavnMy+TxsUAaSOrvT/YfwfDjIc1S6Hbaau8fTOd/GW98JLCQ4Kdf4xTSqYKuMUOlrsKkqNFGIcADbYKj1Ta4QBmLkfgqzC97VrLoCiSq9Fl1vBxOrg/fPrLOST0G3NVuNWJk5EZkCtpER/2OYu6GPYYVC6Uptag4S28BoXMWGjCgxgIK9ntHo6ghGfiIzS6jC2Z2Dl1IuYe03dJ1clW813l5YWMGme6xhKH7pDCMAoYny+7L3xdRoFj745fuqo5BSpGr+unrF9OrFdakLdNDSxKqNeP4YNjWyDyDWlYefqp9RE11ZEsJm24KDqIEqy9DMqWIu+lqZBzzkfLRUVlIqNE1IqG805zq3wIy5mLam4xu7ytZHDqgODrKoYRLY2WSHb2DGgyP43r/FZEGaiHCh46AXCa4A4RnZuf8p0CJMKf28YupI0ojuBSJwqoo/v9ROQQ0HqXREgQiC/HcbtyUMZoVNQUwqplgNPPwb0QmBTRFvu+K5ucnYvtPEBsPXCblaaizRzMxdGr+bkCGVpOziBAzohKFWVggOx2FFfylN6LMU6iKAwftOQIEZ6DNJwafCfdLzYsD/gdEy8gZSi1OaJ5XV3WjGTdPv2zH73cFFyjhqs0IonyGu0k24K0NoqphXNQ2fi/kzQWzSHFSddmA+fo4MFJeRPJqNvVB1VpNEuPMMBqA34cA1PpeDWx/ZEamLP45ZEXHDCKP2oaCDhnEK0vJ1Ob91EKJvPqqDEWhkkXTNCjTORumho6R98SIOd4WVeM7Yfif1LGMHveDRZtZXhaHd5jDhao1X/KqU7ZSSLCxNYnuKTzRPIeV/l6awPXHnKKKF2UR/m4Vsff+9BI571JzAjKaPEDlJz5hx02a5rFnVtqQGBQ1qv2SNeMBIzfVA91FwQYvjJhzS06D9EahaBDP6yT0XlOGwDyyBzrGTzccyuLJlNO1UMcDOHvSewXhv/fO4n9piaS2ZpRoOPic1Ah0hhzi8Ra88iOYtHRJH7l+LeJSpL3HlNEIDUvhuRMDY1rX+99jy+iRpqaACidqxdn116u3p9Ple4fCuPgmMFDuoc3mCod5++VxV+2phOFbxJvvvJPrBvUgQY2/c6cb/1zM8Rd+xVXz7o1zS4KGy7Zdm0mbSAqISEhRwqGq1YuLr3HR4BNT3GDqDGN0lMKWn1iz5/X2snXelyfbVZS4AU7RDR4tBScH99mYevFltxrHSH+9Z6rgNvFbhQth82q/AOsXnuJcmWKB9cUlqpVJh2fWo5d5B9/8U78WANjhLCzVf3lMuAEydtgUG9QW6qThB0YOAI7pKcB98tFKcTyq0e3wy4lphORB/k2rnSA3gu+j1XELNkn+4Xuq/jhJ2SlPYaDqOQK7e30QJyFaCE0cjUNuChfz7kQvoWahpPUWHz3xpIvsJQY6HV7CS3rXF+7hX3K3nfNhlLapjNGOJbPbCIpQ244x2sP7lS7ffpZ8sDccCvddDNQ+VAMrfeZLJpQ74sVhA2CB+zlKY6DnIoMV+NY1h4s0Eev7/NDNTrwTp+AbjOtjPx5Lo+oHXxQ0GMNMll1BarW3NU8Kw8ILXuoyFOo+/Rt4oRAdOu55QDF08VSlNaTYeoT0/7WQDA3zC9jd84YrlKxNN+KYWGom8hm7aLvlI2qHTSzZFOCkwJGv8Si2kK4/GudX1NuVMiRelRAYangyDp4FM2+PT73Mu9airzp0pDSFE+Z9hIkIsS7dhMgrad97odhblFMwScTgBrNbmTFxRPl9vtxeFej247azzNxSK23TJfXctnUVBsLgjVPrkjI+xXaEXfRzR+dQ/P6ijY4cc/Und6GVKeFfj0Z3F40u9WFPjYoIWRBqveD64+g4zr6mOBJCU79MDIMC4rCEUYA6qXQ6ZbJCvN6wHkaRnZ4jpKZTeM5Wgxskul4/ojK7IqK/qzRz8lIjsnR/BR7KXkFDLYcEzyOtEsbRqUfeAOkJI+lBdgJT1Bk/63VW9JnFrtI2KcBKYjhoIyYVWkkflnWZUXioBQ8toDl5RsnDBBk/FqdI5lhhLQoe8Vcxrm3k/MAWridrUhiX6DQynlmo0qL3QwvBidnH7uhZ6yjbtCcWsz21FJAVqGxxgoMBufJGyVP0RbGwPYOTpKG8WVRj5rcF+sBV0uhrAycvVVaVDAKkoe+R1GRtGazOK1STbM4IKEyEBbnVBd1hzcFtXlRCWX5BgKmb7U1wzcJhzQb0pdX4V92FZeTuaSLtWs/biJj1ewu4DHIEhJQTfqnaERUhFbX/8/+9qfrW2M4E9oGfA9xwTV1flsglmKOi/Q8B4/gLsvS4cUNK26kTpjgZXMWuh0EcTW5DRTZcf2c+l3t4X3uhxxzSETL5ca839ezSM8Sf70JGW3VchW9HwZc9H65djEDWsSOG/hgBl+WbKllY/6qHnlmjaUT8CJNV+4cLJXElmA+fKFdYD8pYcH6umGueigtv/GzBTY+n8+v3Q9B8BXQmFIEOvS+lSb5LeulQ19cxOfMeMYkf9jCcGC4mw6Sdxy5RQ07ew4eHqy2agaixOS/3UJDhJX/4e2bthGDATQNVKp+8daoqorPeDgcVpei0u6XAww/0MTmScf55iugS0Vhn7sEwCIz+BDXqyCiL8nKRsRV1hqcJNl2rilR2h1hfr4vy+1czNrsUR4gRIakIWJYa7U/GFeoyVVTg1la1ZscN+pgDbeYAgMuc3Y9lnet2s1xYoRYuzo4x/N4eQd344B5bkP4Qd2AtbCeB5J6kH6+/8mudILIPt97OW2XxUTweBYCTAyAdv1a7X6IDImG3gnDQKyah8HyDzxcn6uQ2wPnzHB3waUNpmcIW5KsFp8i2l6BkH/DA4DQXLqglBC91+JdkdcsV2/g2J6eTx264T8V2K+T+ifF3C0sdNmxVc/70IwXd+NC5MHh5ih0VzAZWVsG21wAkH9vyDAPAcNiFMxiVwtdqrkGubpwdEHqugPKevzlaI3cPvP/tgycJKqERLC1Qd3GSYOnDlQUY921WERI9CwVkLWgWeYjI6BkxkpYDKykxJP/X2a9jdSnm5fsNGewcfsGH+tb2DixlwRvhcnaF/qxcjgG492ELLONMJnxR/5eYpMhcDyD4yVNQIkvkBedHdEtfq4pHUj/GrJceLy4LOvvIqTVpAU21RMkW0QXIS7Ek6blyCyg0ktIxN4X/h4ONH3Wdo1jPU6RAu7DbLr0NAKyaLKKPc+16ARKDOJzjjcIX0IqyV5DIpZqSe2p04gFG63/H1+WomyOiCNZXKUFxg2yK0cvv5NpX3ndc8wcKw6gRB/m9hJQV8NQ/UCh6EzBg8LA4PSWHvBCSBA9//dbQIzFAexGtqqL0YiUNqmpA1FVyBmfZs9ANqKYkP/P/BxEHqibA4sy41gYOeNjyXI6TQyyCSkJo9YImJjOPPTqGVz+6nyMPQX803CECLh6qY5Tb+KWaD2p3ZZX46g0UixMcfTxTngaGskSlqklH6p/snRg56mOboL0SJTq4A/618FaRATApU7A5/7huCKRAGy/Bu7N8PkZZjLgG2T+PTkTuDi12PVUtbXmTK0N4LcK++NjbhibgSt4o0ddMZLQZExza94tXeD2/ENIbT7j/y/bXfp/WmwuWOkV0xVLCNcYQYUpRVwoBW8OAu0maaeTrUR6oPq7LTsIcqVnGG8HwmHk/EvFqHa3G8X+EWF8v6Elua5UASy179AvtFRuIqRhJdiJ2srj3GfWdHvDdS7cPCgb2FkIz3xqi8oS3X5VAQVxvuykB4wh8ZZM5oOkuhRu2kDnqgl70cjJe5f+8f0mrMSZHBGExst7HOJJ7n0IcfFwofS3U63kIApOGTIrsIJ3ejg51dY/qMAe+ifrxSLhTlip5pee3HmTSj0AE6o6hlTIAKczH9LbKuVE6KdhFXqytulCW/oOhPoI4Q9Gc5lCg3BVAQg2MjVEd4iSVjSW9eDfWNuY8c15mg/tXtQwu6/6q0Ngz9jsPfMD6tUa+yYwzDbDaH2rC/HrSr1LvC8+58Efrahm/VYS33YNwG11/syrja5cQ3mrxcdwltCoEfwP6awo6f2ftnGjb9QK4K43n7YCUa7dyBTd4a9W76XT2CfFz54vAx3RyQH9ze9AjLp+mwFjhmnblIljWgOPE9TB5gGYF9bFoMjQbxkt91kZ10GY5lGRJ6h1AJaf6bRchIvaS0KWdTaxMkWhTqOFYRjB5xU0WDg1f6ZBQHgRrkOqVtjtBLRiqlvNpcbRXHNo55ESl7Mx7rB2EHLoycwqop3Uz6GqCvoLDW1AoJ5RCFt81xi6dTt0IA4d3Oyi2sH7h/tUhX7PKk/ZLv2rHfmQs7/8WAVg7R2+GlAnonO0y+sYSaAU5w1lWNhBAdOHG299HIA/Hg053a0FdsWlRrNdMwXqBk8QCeKuiPrYCfL74Ugs2t/VUvsCx5yOaHgAYQC1okjiCJsbyBENd3B8y8HS7e7UOcuM5A7Rqaa3M4XYWKvRhmEJyqs2XGxXZsKz2bYZECxGUawIPeUxjCbWIjBDPpocypJJAshWayAFiQad8xIg7SQPmMP+QgFbjqoad0f3Ii9sI1YMW6nfG0gNCzPUPrEtdZGrFX/dLszOaJcI3QUnYLgPjkq2A+PECC+ghpbwZutR3by5BOUac8WOfh9FrkUa6edJ4V51f1Q8KDiniE1jQZbhbT57apZW6+EEVZcZkQ8kn3yfUypFXt8rd0OMzJOnCIEXiwOl6HldJqDYJnx0LpY3DjVK7g67exDtIE2JcQhcFsX9zsRLdHgUWL92nNPFvHVoHp9bpN4l5R0vq9zAhlUCtdXMGJUXZ0Z8k6aiLvT5sxhl4SqWpHyz8iYySpgRjUN8Mrb0wUWKLoldhek2eKyb3L/t2RXrF3tWrzNnLa6B+PgQcC5ekijApF+PeBX9V6Oe+6QYGIq0W75SuCPEBp4VDV3zLc9BEiZ5IPZjvPcLlTvCiZMkYtNvO0D8Nf+uL22ejYEK5rUWzQt0vpes7zvc/+4AUoNgdYzuHo3mDUXc7GFDw/KOSkXFeXy07LQZ+cho9e9xzMgmOM+PeyYe9g80H2SDeka2U08QmTcJPN7mX+O4XELUBlBE/lu3u1DSiIwd2knyqjzabjSzWRQyxX57TAUmuhQWPEUMKW27jN2GLTXB7PUNYJKF/r7oafJxDAjkWd9cUEJ11KuDGVD5kHWywzn/Ogr1qf5RKkSYr6L8zisaArirT82Nwl/gj29Ijub7NDarOZR/cpbTdke42FM9/xE4cX3HIx66EziMnF30a7f4IOTvIOhR4asDoPdSpkefZ3j/rRdr2vgWZpyvmiBvBoOspZxmfvDtydab40zjrMnq95U3XhZ9kqQolT3Hb/80MgMMB3fheLYZWnJwPwE6VOe4YIiqauD4OpmvbE3CNvimSo8I36YxBN/0Iu7zqoo2z+jfBHhiYJCY2wHc+LhS1/pWDW4HsPUr52krS2VtHNeFD/71qusJ1AXtat8wfyLpY6tAIIOY2nWBh4LtKc3W81C/1Gdi6za5g4H/ttMHv/0dcSsXGyHrsGtSIe1hSf7HC7q/q0qvKAu22oF7u+/aatDu9CNjegHyLbS5r49RnU+hWfnVLaAVY2BLEBguBiLqJagLXJnlmhnMRXJ7JtA46O1m/nII3OpUc7LciWBilH4PX+bmEvKF5SrPyntF4PiJHIAYP+iPWTvlytWOQJyA51RZpOVmrHDvyc7MUEj/7RzVgzC3W7iFav3IvTdS93gpgcRBzCWd4Z2if0C7iIzUdpOFxrP90WKcq9wndGbM9mP+YNHwLvlPVIYD2cURCFaIn6ogupB6RqxntR4gA/lLCJhNYg89zDkV4pB8aZwRNN6qiS7N3OqTB30DvbWntIVwzXt0CpfdIYZXAKDR1MrQqTOj9Dn9GXCFaBZXsrw9obN6h9pgeU5ivLDcZ4HOeyKvcx5hyu86YAuNKn4XIM/FvZk7tO3bo0c7JHAUyZnbUp69PAzqRPBWQy888RIa302uz0W6CZQggK5FD/U0qGCXFflSw2USJNwftHj+6/4uqZ6RKWoGrqr2ojf+IBdsNMbARzRb5IV2UdNo28j1u0LLd73fn3GhyA8NLQ8oXq8g+OhBaPr8vSj7Pf4AMyRKAtgCQcBgY0Le1Qu/UMk5mlLRU+BUdp2ZgSN6JRP5UBpAaEh9/Z1k2H3ZMu3PoCvaY9p5SW+G+GNR5WXbiAYtueO5vwyJ/WstAMa3LsjqRSp8mlS8+wJDPfuDIjJddQDzrm8N0pVC/n0M4Agt3KbC+YgQyv0Q7X2uEwMlaA4U/2CEp34uRZWa+IBqj9aL7mJ5JHedE2dJntKbFChQBi+I1+8aNsxFxYDIVy20hP/fpTEhVuAZkyaqETjYjmoj5abeJXfG4jVFo9BqB3L5SZTUX0oNKkzLB59+z0RSpaTlNkH7ReRyuHbu2nKK3wy/HgmHABUsqJYiZWGhO/8vHdlM4Om7Z1ZLOVkW5FVuAisLjTkYBwv4kQ7SWPjOOcP4Dmf0CJHg7NeXSV7R+S6cysDR7JIactNCsQ2hSc8fqaNXTgkpk9wZiGLqjVRx+fNM2UZ3rSsc2dQhhSZntaZ9l4jQpz/4vqC/1bQL8wtEK0muADuSLZy8CgvV2Am6x649pAUC9c3Gg2uB3m3XMb6agi4Gk99t7rhtZUiVvmsGfD2qv1fzCbYFj1nzIHRTxs2iFZ9ym2UxE7Y7hCdM1+r6/WrTNqb7xoPK4UtHdPxlq/9CSQbBZlkDj+EaR3zHHLBRxrKnQi7yY+vy0Pe4XeP17DfVlxHXJ4moaSScI/W9KNQhEgLDVNbMwnZjLiVU/3Gug4dVmMCS4ATNj7y+0eHeNXsyjFhK6p28Z0MrHWCKWpCFsZ7216NaHVhsXD4N7Y2juCOnBTzitmcl0SwWNOC80O2QF4p6AVmsliExkn6UNoS2u+d2YmCNtmjx7Z4cjsycWFjHescTVtkrh4iek802rqSyjWKqwKGI5r+IjXfPEWYyAQNCoHZQxMhuSp2PBHt69VWU25sMHR4IyvZ9bXii81MqGk+ZQTMV7jK+0Z/e4CyZHhpuKwUcZvrh5GCnx6unr5IaGc69n7//rrbmGnBSgjTxnic27PuSxCLgQobWZWwlJujSKFRhAuzW8KW5UevmjjCic2mNc0w1AH4+avEdncN9JQb/nXqRc348ItcW2Lmb/m+RLgdtE7fIXbS61vcJuUy2FJ680xMKGeoQypfDws/ZVgoVYXEZ+CCBcp8MLR0k4+zhMiS6TxKcNMGAhd3NMKaUAKKnLS+cs/ZeXYnUZaxsqjauk2Zjp3UU2yWV5qqr5Tn2VWzI54ZCeGCxe2LKLnFhMAF4TgdtBsBFdX1+9I+FVSvJ1hTA1hq64lEfhNO09XD70ox4RKBCdM/oWbSWC0KyQcEg4SkzNWqVM2Z94TDPzaE2GaV9Rc6IKTouSCJ+Veq7Gpb5Ppee75S09n7akEfF/bEAjYOT1MI+lKfP6XTxp54kGL+EWSxldnSi/ssiIfTeai36b4Y2EPXiWjxdVnS2myaPEvOBo2K7nrIzBB3BUTr6YAPxGgReB8WvV5beoRHdskULFry2K7uzth5M/XoEPec46po4oNhCxKaF6bEKTml4elV8NSFs6h6o/XOUColWOZR3f5pd6wUClLwWK5AXAnqLJk5O4OKK8rD2fkjU/oHiv1gHTqnaS0XjN+d/k9pILI4V4y/pK/gMb4H6NL/K5MYxFpsTRASMeubOZ+Q4+OxrcQcLCGbMBoGhRSPcHSd5OY62elp8nIU6lC2VqmTZtqGQfCfcldgt99Yu/3LFXK7Gk1RYNOcOtJSdn7PCDh82ZKEu+AzkTnGhP8/0QeY8sXw4YHTx3/25QZEDL+TX1PqXtBToXpViq2nQI2mBce9YPh3ZK+ervDNg+EJpy2UTpOPxECaXbKCy4/8qthDMR37s7lUYK+AoV8UhfxP7g9Y3tjx3S6td/smrtL40TtbypUoIUL0xm8T8lscfsc4rsYNPoyJ91P0UFH3qahzsV0SkoRP3H+nXD8LtXrzgdhwpaVnuu6+Gb9nY1g5YOKdvB4i0dR33asGffIIy4g/dSDdUZJLMqKQBjC4eGfykFyheNTHcoUoA2kxa3soXNVQ35+Pi2/A0MbyUx6CcbslbctpBqnU/9+g4cGOFPbaW35+c0wzRpoH92RFx+gCevUp4twhMB1bRLIAGUFJ/bBzQxriQ32MZUwEor0gM0ExaoDg9nytWv94r5/CqumWs+YpzXqj5jBAKwVYPKlqwTVVs6Idxv7Oh9GpSyl21/ScDBtWTmEnYk9NasiEtlCB6ARqLzf8g60iY1f0Nt3/TajR3qRZPzZfobssrSwCKWCcVnHB3WpanUu2oG52xkrB6skGDGJJqkRUICNpGL8CTCqnu7nGNSmWvu6GxCIn2FdrPMxzxTgyGflIYjicO6MrEaTrqD50OcgE1MoLnzVKWgNV2vLF+00CKcgYkF3jcW6gyV1xQju9JlzATZYl52FK6eG/ugQfcqrLnr1xBseSJ+13fZOEKkru/gDldqYpsv7KgqeHawga/UbA4TSlJ72UetlKK3lSdn6tTMTZNsL+hJBsH1HtMy6ZSu0QJUR0CFMytJuAhrFDb1PoJkAz9t2b4bloB1xuehbyOae3A8y/TzxskaLYcPoFAdF+6F6nBFIt1QlbLiXqU2+/C7InDUkL1kXYVLmEmpTRm9b6DKHY2F3RVcbWyNDeUqaDL7DkeQfTteZMDh4nR4aIYxKUH5NFj1whPpfhupqTtUpCDAj7ubNu6zqjIwTCW4d2sjINaXVU7i0nCUkpzE0ly8HsxVKaT3q9i2e3Nns95L0vLaZidka/7piGbUMrvV8JYz+qwyZ1RC7QJMcg1lrV13fvVGDJEHsBVl4GiUVEVmWVteOEYNVvtZ0IW+Sa45cPDMb6yYbYd48XDL4jik6jyz0qloi1F+zt1gv2tHYTVLHJwno1bKjQokiEQNwZj7p50TLZ8X5Hi99K6af+gzos8xOplwakVztHMWpUTvo/s1INq9Xrj1hZvKo/mf57fC3ioR6I1/+tbQE/BvcSHi6yespwCMkHfQwAaCFwPGelEWKlB9FA6Ak1RHWhbukDWVHD0/nOg96YkRszQ/0PRD4Pw6TzK6U763FOiIdNnWqJS2Yuc9y+v7soKAcpMiW3LjKLAlQOdVI4Dbl+/Jgn5S8CFByh3Juo3avSTmhVFPgyIv1tsarAUqXqLmfhyJ57/RZy5xkTzIFIF8r9z2wsiyknwU/JtdmDYooR/nKSXi+7Uz/LXMZb6cqMAtw2AfjDZ3217bSZdHXbQIIXNgvvJHEHumf99FUYQF3duX4wGB4MHR+Gmo1HWV8WLzRB+D97VFp0vJjmu7le4KEuKTX5sHHSPqa3YJX9Mh+4T4x1EUpu20DsqfrIwrDPLCXegOCEaOCZaLsqXv9qa5amRQ78aGhEJqk8Nd9kTDwP5STYlLhNkgyQDYeL/pcq+grhRJMbWxiBI5D0YBMVtw0YiHqOm0DUAzTQt5udSukeNeK3n/CtOeuv/Mi2a0UnX7BMbHJpMAdVXH+mJXCRcBbG1vdWUweUHB7KLiPy4eJjFEldHNoY9DHJCC8vRlcKCzwNMfSYx9dy8qRdmmAJdikoLkLsmqSB8YWUDEgTT/qPOOkIs6/tak9tzZU3X2rH1vVf6zxXjQGEy8XVmZUm9HhPSf5HZqqmByOUxPINZynROpWgggAoRqH/x7CVEnmsGB75Uxd/So+ENBOhggLpXzsQWGxb/gghndC+gDe+zePwJUOXsPkemDR9sBa4QnqyrZhhiRvPCX91/o09sjK2F8k7BLX8GU1jnY0czZ935v23o9h+41uebloYukTF5Acng86NWN8Qa0nK0z7EZbxnJamo1bBOSUos6WhOiWPikk90V2CmhRBwgbvfwpSi03N2BLH3G1oOe1Pr7TlJkDMoLssg1SjvGnQew+UBirtXf1rkPwCMDpvcqwCrescw+jZNQoZlZmTSbRxC1vbJpATmdkCrMEB8KfLWVFsDKejfYOdLQBqyLUOwgnPGC0BgqHaVEgVq+sJvyyZQmQS99uM4kkJjEkfYJ37xWZZEvy4XIzvTMMgCPqPFm3CCIfF+ULcXVmgy5CR22LdGLKg0qob3DC4Z2258q4xuiL0l9gMr8M3TWM6euQupOyH3FhCG1dUnSrYGtx9ujZu2Gho5eG/an2Lv0I0J+6wDjDWgVP+wI9zJnh5ulOv9ENj2iVRVNSJyle1u1YjrfLebzozrHnHAkCDCF0QDDlAjpZyeTd+wT1aSk12zThOGLaEeurnlNmnoDTC/PWefIhfihtE33iaKUN0OysEiOGz6k+Hw/cbQRCZodnEYMzIf5tsIeUj4VNYn/wNXuAhgprK9vPYdwSaYNLbWUPa3ykJBfG5J/WLk+2u37syD1Iga8aS7IwhQLo6yzWbx5nglDQHLkLuDU2JYAD8KFf6BRf5V00X6QQhBbOL+I2CT0Cb44DLpBYuCyCjcRoKmhH7jvXhvwDFm3Wch/DYf77UxDo26gkvROMNLBVbIGiKC89xzH1QS23D7/rmoYiia4ley6XVVQuoSELfUT56KwAYF38AlMFxHaFEvHOCtWSj/2VtXNfPByHG/7XLKT++nqYQt9PC1bxd0cJuSkA1ot7sUwkWu7k04fqD3/BkVzm8J6vGNxNsqOcn9gUk8+119UX68imdr25BP+ietJ1EUqk2+acqBWs8CzbKUcYpokzL+YqJg88mTo1nKuHXTrIMAp40ySllQZJo3cnmC11zXKBbd0x+JABg1/w3HSMyQTHh+uWbRmQN8KCyZ3elKaiVG+ZOB+H+ooTE/jpDPBplkoj2YIXDKBqExxUaQLfb3VFDDR9mQ1dvmI+OxKk9i48w8S8uktHuipLBapMuzzPwTvk9njntkiyf4pv58uduRQNEmvZNTLAm7TV7FhtJQgiHZSX7JL1Yetg0fi46SxjIU5UIBp9PDjcop1vh7AfxzNmAshjjZE9InT/VnEGfHBa4v66W/M7iCzRF7rYlYJXoxv9Mj9L11+tWlE1q0lXrms2gZW57bbslnHRjMjH4nbn7HAqQNysluE0FzmJWhb/4mE9IReR0KAH0dmhBUreyJIBTHrmeqTY+yGOloA1uYpRZLmbKUTcb9k6/Dai6A3aMkZDPUNgj6B6D3RiMyfJ2RpEez8deF0tugXJyQz4ECvCHN18f9mfzqnshdDcC49gKiDGPVheALuK5aFyEcQphfotEPMr+EKsP67PmT5SRNA8k2KD6Jtqz1KBjhliHR9RQT1v3eP+XNe4aC1pHrKV7V9WjHtzdCroMkTR5IEza0Dvl1tquO0LVAEhTer5j1yvGLCDSn1T5bWSe7Mj7k3dW2g/a6lSWsYeljAACmZqdr36dvbBfk8GxQEcGGwQ5JNvE/NPicQyXhczG5VJ43Xg6yyLi36tC1cZQU12IcY2qU9arPLAhR9SxOaqn1mh3ayJdsjdg3MEB4HWc6L50Jc9Pqld1IoX9s3JOAXuKSKhP0cNh9plfHGPqGaDa30h6ZhH2T/x80Mb8M/9vRGqc74VyrYvJXw/tOWUtyiosi7NtGu8jjN4GPnxHvdKK4OmEIkk6NtKNlggLH789xTzG4onE7FIn4BFxrava/ikZcAzSCzyws70zEMs6cb2iqTYq4hWQPCFpBYn+HdJS/7voM62PkVhvP1wua52amATkyBHFk4vGhxoTfNyWu601p8zDbqTOC3h3JUVWxfYwD/kBO2q8yzfQ6nkLFF+e1H/vmQX1yVZaogyFg3cG2O8MWZ57N5gAznxfzGBi3+oFVvEIJXWicr/NEf45/6XgxRvXsBctaxVw00oiUtGl0D7SSweD6W3ilMHR1adr/gwV0FCo6QBRjayLzGLr/tuRDK26Yl12ghWQf8BwkmtnVI+sXebjHLIGAixY8AzXS93/WCgaG/pcwS/08OWfuu7yhzD/6l0XkHv+CG7r8PBTVJC1+tsOXmZUDi+Bu1iokaGDyhW6JuBi/PiijMpSsZ25fFASCjWrkfvGOV6FM7jb0pK42svc0x5a7nkLHumtmtL7LZL28qNOvlXzWZxOBEf6DnS8ktwxoam06YH3ljCy/n57IAcfMfyVDn3nSLwlq7+TXWloBis4N30MjRur0kW1LiWUInqa6ropQMznZE2dnuOmYp/DngLTU/3cvwpWCzHA1fp3Xfyu5+PSOEQGrYXO6/6Ojy/Xd1sIN7/5fYHJcRiVlX6tuHx9nh7ke7pUcWTwXpS4ryUlO9hl97/TNUg+CAlCGNl8+noiUqhF0rtGO6gi0nxBb9gDUTCgQqgY8M34KqCOpBen+uz+m9Vz33ZHJXZAl+RXVaW5JU970X3TE0W1DPSG5DZrU6tQF1trTJPkUFjvjo0RGIA8irq7TAra3JdMWvQG9TgTmeQEnEvMvEAX090mKREqg/0J1XS42n4ACULCd8L/A5/0E4+9unrpR9g1WQ26mhUgTgE/SMDoeWiIfXjt95zTO8eCtWtU9e0+pwtNd6imBmNpcIGAIfpbeOTkhAhyng9pUyN7ROZv27dl2rJVtEYzqmcGxRpBqVfeEFtiwLc8lwCaMkzQ3+fRPdrOVOtnJYkUFXIkvRZS28gxemaGJxPVVNep1/nENEwOnz59KvOul9rHLx+yrEl0p72jpBUtK0U3fqzVeIcUn58RUEx7TkPoyDPiMb0HFtLJThcdGSjuV3ZT459m9R2jRdLoz4gr+2E9R8o3ahhObUQHXZ7rfiTAyYR0CqP+Bsz2f+zCAJCWZpnTRH/GZRZqiLiAOk0CPFTasAQZNbvN5WthT9DJrkGJmtSb/TClYFTt/TqDusqCnON35kbYVDWe195lG9wQJeejFI8gPR4i4D9N9neA3ACX3Op9qqFrmmGAyj0JZuWtymaCz58PgVuxrF4LuYfbtO89JBrRWldkPW4F5rUsWQw52VPTKzmVqj4Z5gPoodtSJuw/0OfQGhQNzHSbm8Sky6tFQUe5ZsQAxp0l7Z7SdefkloDly589rQNeOhlCvxvphHqVOj9ykzDmNjBnl/EyObn8ML7xWnZ3/KG+TuXwSglpKLogXYwv4jBGmgJ0+OnzHqUJK7jY8oq8EHk6d2Ekn5nU5LhaS288SleBiutXy5EjoIDJuOxkj/YrqPYG5Pr/mtX0LnFwJbQgpal/PTGQiOnhCf4kP9WbHs+ZIRI5o9uJ/LIC2o9NgtfoWFONCtpC2ky+DiL0inwqtc1rQ4+7GWyMPHG+XzharZrJJfCa1rf5B3QWB7boVCOfNjAfn00NZGdAUKwOgnLM94zLHX9LJMzUYWDqSbMR5eoOJ8pc0jteVN+huHzw4jbSiOcuGe0hXsGCE3sU0WbA2mLxITz4qeOAPfeLyKygTydNQkuSp179m9BOVpGdvrlVTf6G5AfFZyfrdXnE4HyDMBpgiid4w2B4QSq18uEeFImMuGQAtQz9OSEm6YngxIYlXU9vpYHQhpH0K6U2Vq4hxIAR/F7SW2r+8dAUeEACrEDoGEzsLytteUVCc46UyYEUxFQKteH82lN8aQge1oL9WaeAUleC0Mt8MUblPbmRmuXTFm3qqItWuPgI0u954hcRKXXybfeKeKP5X+gg7y8HYq26l902dhO+Jf9avKbyVE5vqMPPUXfr2nljhDYL22aYn94ZJVZ2iPc8NlSh+niu3LMgRiTnvu8icE8bjKYWzE0gR+EoTRo4p3wmtmYHvXZXpeQNPPU0l0zb58URg9WYLeMgtxetM5DOF7GIUYluTLjUqwbi+ZIFYxVftyE/eTDw9fBQBWCvZ2jZW5e3kYHI4BW2j4VMCBDLZ3kKXfAcTKMW2haynsZw2HSCRJAq6AVwAM4ukxQogdvE0QjDTd6tAf2hkWY78wKEvPM6vX3C7a+3YLo5+y8SM2+JDzYscsiA2RNERftyfPzbkiO915S5DBVJJRvcNu0PwqAM9tHAOf+cYL74k+wkplQzx7eqi6ocq/45/NLEjXUzJ+eb/6WtnvqHs4uTXWR055uwdI251p/t7bd/nCueFvP0iSU9oeHpWWOSDuDjQE56vtZyjWWsFcsCVJC7K9kb/IHig1SjRg1jigyVg81s5432TrIoFN6n+XaB8yAaUN3Q9VkmwKTXA23h0Tfmtwoqak+xEWKNesJ8+Cx1Om/lGlncGcR5w6w3XXmgdL6WsNCMxUEcuIYJfnkaMV7w6BelmTwS3za6TuqIYTZ6NBl1vsub6xO48u2pAxgxlAHa3t5MJ0A0S+mUugSEyk4cVdXLBRniE55HNRk3cC/ac5KCBIGRN2DTV9/BMfAmgVyBjnev4AcitAMnuG+m7ePh3dvmYVJR5hyRxwLnlmeh0E+Bz+rgd7s+uaH+zuSg/sqnI7Z+KMuvVqeGeHQEx3t+ktMJDmXRMgb6gvaODAZTyNwOocY7O+fO7HivkqlACFctCqagokZ+3D4oa5ztbKOe8x14b1cIY7ouj9mjE0mA/4DeJxZ0uv2L/yJhDg4wzax3qIRqV4/wLoU79F9pWFg9ITbn2AqIkzs3hxB6r3RPQXUc5QbfPrjDkhO4t0ZDh8duBHW3CUnM8LgpRDfry1M0gdJRI+W5ZXVr1bPQ3aQruFiJXkCUvUM9hYqj9FkRwHK3R/1EJm2RRMB77s34XJ3WELA4UVMY/W3HNAQ8SWVI+i8esRTX5CHOOXtm+WDVz0smPtYl/tUZ5NXmlV7HchtEzX0MWnOITDBwm/Z+fT+ZvKWuRsPKJGcj1k2clXV/lJP7Q7bcMFRiFOxA2+jzcjU6LCRr/Dmlr/UD80kng4QFODQmEyDphlPzZrpIkJ1oMwxvmcnrkHD1bRRDIDUBvKbs0gCWg4ebrX7sss8EgGCkDcg1skKWe4RtQf/PMokC7aq7qyXJr7Ld/0Cb3Kat+iut1tqfyvXsHoJ0RKQteYHu84xKV4S4EH46OQQhf9hzu8tdeFUPYiRrPZIyb+b2qLQw7JvymBZ9bkOQiHvchWgZTT3SbeVEYvLk1xNJ0i7L68mSC7WCpU88oUsEyqHgJBzE6UBZQukguY0lFU55mVTSuZXdNL8gJrpZHAByzTlWC1hMvwLI7iYq+jOsAF9UMlTeHkprJeaSjaaJhIqn/RcZ6osAip/jm8bAb05PgHPKMNaOtLjUE8IO76ZbbL+DIwhoNKkrQmJASa8k8ETbVZ5McecQ402AuLpMsIXQb41+ZmUMX7jD2GYBm+VpmrTZ/eMYRsALJcqo34m0ODZbn0Gw6aCqA+VZxLZNiuO2tides8Sqvkc3MoaVje33pFeHA5/owEYTKXVKTB88XPlNq8OMYJCk5rEwmLWpoiJof+GWPe0Zrz1nHsNzzfOdigAI9ouYTnWfQFMKV7kO1nC7blTj/u04wrnkJVC3PALpZa/ZkmJzZZvQgEjbeUglkmykRJqnn87GnRZEmCrVtlSuifoDneCtGKNxdlckxg24DguhpsWdC3cO0h04WUmKEnYrma7cMngJkGiI2qA8e/xG+5oIgDB6tInpQkw7gd9OLQ2K/prjy1UFQmQi/V5bVU5krJR1OJjjtQLB1ZXmnC+rTtlljWv4fFYCPbS0zvevNLQ9GQ14PwvtBkVVjxs7meKMEgo1TZknCm6WN7S4FIIFa1HgQ7PoYHPDm3HZrJLz2SO8ySj097kutDVH5KDhj6JfdZv8gRmpQdtxTJW870arNRWKWzRGA/59rCZFTBP0HsbuOdRUnGSX4cF9GwLk7H9oc2l8hqpF8eptunjGl9S3eJTE8SCTbo0bt556TP66KWJ7C3BFHSJLP5JoM/JX/QuYrcssbHS72mBzwIYTJimvw+e1Mqz9DjUPbkLguHRaZYfWm2bsZ/mtigWvBgyDVklVTp6Ypd0hZhSl2b7I4TVQxcz16R5EHyu3bXxuKOERb6SP/ZsTVHwLIURGXE+b7X4NyigaKXqfu/8y79LH9Ql+E0rRkgnpGjHi9n9k/ytqGi35n9HuZt14BmHsRbQF4OUVC5CHnpmyzL+4ZgCjqr4bu4O141hzodlSRwcOHRArUrI8APW+SVJzv82bD6LVUjKk50D4gR+JIK+hl+EMD1mJcGg8dDzT5Rdrp9S032XAunuNlZLD1tDK2ko1napnMpywZJ8DYPWBVsFknOgkzXAYDxxp3J5M04BkBl2exiMBL1X4F/Ha5bn2TWeo7WnUzmNJMd0kdwOtTn6jpwsbavkw2eFxhp0LsDuCGEqwihhd+eklNrSRly2UclXnop6SroJ1xRoJa3n4drpUHP98RsMzQSIo/Y0AuwsZl425sdy4x3JmJoj/Ks3BjSRdS1YTGfzX5PN2IrlgEUVTzzop2nuTQdtM0JVf5mPRrNqwltbJ5doOOqVw3ADhjLcE1fsRRnTAucio6A7rJ9siK9xtfDSWNNWWwD1IsjrS111FZlxXqd79LMltiwvC7HM99GGZSxWKFuf+ANZ07uAl2dZHQALSXPNhUqhcCPTRmCyMxBC9e/cgFgycCpXyVIH3FlL7XFDBUzIt89MvRuYtl4wP+33oKaGastSlkyE/yiyn/uPCL+IjbGA3mGTJa1SNhd7gBmv3eNNfLzl/0aXMNNc7VKGfEzvIOI9srMlvRIjJTzESuAwKeB0mbO9027wmKbAKvRaFiA3ZMon5o7Y4Bx4pip2+y4U1wMPmjfIsewrD/zTAW+4qYeQbqDcewMszRz4rq61XcIKvnaS5hWf5qtslQzJfObhWNj6quslwCrNvCd7PdXEKi82yFZB0ORJpGgnJ+8IvR4X4KRIJSSbDIMxWTEXMSTHkWchmppX2Rew49vCKQ6UkTiskNtOTpmvv6m4aEFaimz/9rvHDXsdKbuFVsBYTt+Nq4DP6qOdGLMoFblSF/Z8tvfKfYpnwml7XsTWfLafLIO/GhUUZlbOVp7SgqqFhdqJ1kga4L7wtecoJqV9YeC47OwHR77C3pdCid4wvA3BMO37mspdwmUpUZUh+RyGWiqsk8HUijJ2NTt9cCVGVg3Y0mBACSJiXhCsNj1AdFRuiSWDfp5tZcemSssxEjSnLw+kVqEzNUktnJUEFUUptD5C+R35/9MhfMEPj8xWMHl4VZCzlXlLBQxUgRq3sGhzoKO+b90DtKefPdBmyRXlCd9cEAd5dwxnK5p2AA3m9XLaOGYyJ8MBHm3zvD7a00gUfGZZpSISdJb/ZZ5v/M3krGbP2Yk0dzFLP6zlahWpTBk3thu7G0IFKdngZyv/j+EdBbddnwSmoCW/qemDbVugtNy8NnxL9l5rly1LWT6t/iMx4n1AjvBvZDDqc1AA6gsluI5+O6PA0Paq2FDSmFqzcPmrmCoKyKXoNH1lbQCPIoQCbFeVtk/tWBDIHM7yq1R7WiNP876WEjcR52NORoIIdySw13Dg8C1XUWx7xUJOhHMCzdTSvYpTxB0+mlnrakat4bD+vG7Q3ZCc0yaLeu0RQVn53SMMP1Y4oUmS/fpqnoB9kFJeS3SaqzGpG7AvpaYEg2DDc1Q0sEXXlPH2aFTkU3ZpvaHkPEKdHi2kNcqsp5SmSVtPablHUNC66BlVyz030q0pbh+jhiIpvCfhFvn18TFlx00PzKPNFBvQROzkUdpHmK6wGYaZxF1dL81Fq148sJuWfpO8HzBP84qeTcrSBmWLCeLXpJ2/TWkDVzU756/WCaWXAUlLJhFotwRQEHlwTs0rhKefVFMpwJ7Wlv9l1P4jt9C7qkTspmblShAl0Jwy2NwUicr8CT8BzMBNKpWTDhNBqm5tA2Pibm1c2oA7Uj9rR/HcdAaFkkKQw+ge8NHJPBvuS5YMZR7aHQv5anOqRlEAcn/zp85ptO7x9383epEjPjSIRhaub9BJ+PfiMBE3yrcpi3AvspEZx56LyRbEp/HxPI4OkURrLip6gfGinjEhQjGNrSfOsFLK5johwFPzn3LJ1lCdNoJsNgaZL30zLul/njCjG/f9SE2TWQPEZHqOAmh1xMGgNpeGrEdHNiiD/Lsyt1E/51O0EzNVuVg8BEuUWYr5UbV/Sypql671oXLwMlXJjGkHMbd4synoutE/9+YLBCUWkzg6fTC7+Udhg1hXUHo/B5oSul22DZsMEKgeqS5uj5COqS57KoaCXVkkKSDqa5pGW89xv0qB+V9U4arvTZ59jxlE4D1UZmgObJMcSf88k9Ct5qlumVot3dgevLwAPxBrkQWIkKc6LKRuF5+QnizfdiooiO7m/B8XhEdauuLxTWIJC2toFPOE6A5AanLjT18CWchu8ozOIZDwRhHnm1oEyeqi6YYeVczqk80GbavyvQ0iBVlkIv6o3Nlp2KNs5vwIZpQMd3jxVOLAEhEMS2rDTDUOIbdAsi/G3r3Eiy6vbkb2nd8UvIHLo2wlfZ5ixX1eJKciLaGAD1rhmrQ56HCn4i7D7/k7ZNmgYJP/+aBRoLFfQZ8XwblfekFRewra+x8d9miybnOlaZB/7z5tk2BYV94t7QGcDREh69CGEEkjOganmOBlGMntSg8HIvp713W9CEbWq72f9D4TVfKXE0dTOXaowC65s98QGCuX/kKp2h9yQlSRvPWMnNGBmWYOxw72bEjdvarKiaMJvXdT4X2+QiEuypRaiop/aZXCpGUQZYRMZgnmry4+eXp1Xwf2UAzJQU2+yrNz0y4YzE5eepCGtxqsDF9EfSKTJyGfXV8clNmVM7O85HxaRYDLhZQYTEhGiOQVcaStZIUd3Y2EWlnflEL9I6CSTPvYGMQtgMt7H/fzDII43H0ER3pMJm21uzCxZqYdZD+1ZWsTCXU9SrMD+WKOZxuC62gGU3tH6pv1lRkid9QZdc8FJQknf0M0kEvtBVNP+veJY2rvgVLaqT6AJrJ46/wehxlEK7vzD6rScyf1azHz3sA2rrZMjm0j+9y5wukn9vYZ5xzh96qnsHRnn2HhJ0drO5coZv3ZXBxTuJFQ5gzpoo+N9T9Mn9lDYIQQfiBcdp8xLj/+NcNwF09dk6RERUs5jBd5NLD3MaLm5ILDfjUVg9flqshBQazMOIMJU8yC0UiRGOPOPM9bVMStR6UnkmlPXcibnKGhkmny9lQQo3KqSnxqZn6nVh6bTgR7g1uPayHLaiDAI6BMkcMyUw7NAjPpYeubf5f9mlCGfQ3dcMH5jGaDgCcLZKC7BVv3EojtZz/SipFx4OxQPJHP1va5VW0YIn1njBEN9q6/E0NIvemfEDRBt+VaRhf349pUM8RKFAU5oyn2wo9eo/8Z9cw4aqDaPSH2dSAvkSpG8ZUA+uSOm3NvhBVhK9PnHf+FF6bkxLFIHnLWKRXekPRyDgxuncj6GZTDUtvyNjXHpVI6a1Hydt+LD9e2x1xA/fnzbcqgH7xXi+kCZNF4M1VaK41J6dkNGJK4rHOR9LA86t0yXvsV0/vRMUoA2iguwmd0d1GCBgvAzwgQ/5R4xr5pzGRmn9KHPbHsaCBaRaoBkGwY4+DYgr3/QOTiiJepTMQH1J4t5dSXxcTmJ4z8jX4oFlx0vlgLn8fP406mUYzHnhTovycFhNXsWLgkKxReO0vO2hL5rxg7XCKJNCGn5asP3JWjwZ5KZohXxwQM7GXhEOff2TTmOO7DRsvGVP/bNNLpDTHhacZOd/FpLVgLgbnjz7pkpbhkJ7z7vazP8CbNDW2fKAF6eA186KUhnmCjnGbagtowC7qUztLkhrYGIQL2Voim8pWeXnfm2z2BOq58ysNseGKvggENH9QRYgvgwKr5wxKtOFvhCdpQo/5GKzoGUn6fk4MymCDugyQRChNe1DWxbeo6KVxEuSLAnWtdWzUFS1Kd4PrOATiwIhX6eSE494equ+Uev/D+ihU+gOnpNZIaITwH64tBgKLAAkYEa5oAUQhXCgruwYJrsQDCtcTNCQaQ04DCQhMKzhRgVErTQHgUPI94/shruHb3dBmy9H0lmgcCeNfBb4myP66PqcMcT+iVvRTbEIsivPdAMknjN+BGeL2WftGw2OjG3j/LBpMpKWfLFub41Nmq7AtFi9T3qjweUiIguV+qkHTfJljYK9/y1OqcN/Ur6/CBXrJBxMQ9FUHOu50zWMV6It2uXs1QUpH/IOs4uH+bABStGQttfUxUEN6Rj238qDHD70pbWgULan2nuVoMukWiw5ERPDl6qmsKxjXCRTzQSMF1SZmILTtyjNVGubWR7mqDqkEVW4PlzMKxBoX+z9nKmOj+gukc4G/tluJK5vWHkOUOufYFapHaStYoXJ10a3TEHI34KRqAtRDoZF3yoiCDKHfA40USCoLHGX3DCPSjvjvWKX3GrHtWtQPVN2ZSeB5YVRTS1uhhFQxDz1z7lPsTpT1HEBRUFoLNqp4sM1gbPyhkIUKEN41MRCagoj6vb2+KVLkXhe268l+mFM9hHnTwXXcH4LcOGLw7NaJTa+9WjYQq3z0bFf2BHdeg84tuXnJgep0aYQCwyDU+nuM5VW+18SALoyaCgOVY1IQHjSQZP5LjIzeV9mNFHXTdrg6K1t8EBUCci7pmxPU+FyPjgoHckIBgAFoM2NMR0+qRGms95yN9bM+/ixXF713L/HfKdBzZL2V8yYf3Jh9R2gdxkxXvxijnUf8GxIELE2tSIf4HWbRreTHAiOpsaSZKR60wNwPSYMsaqhK4zpuVKwepjkWhJEJcBAqA7sox7BowWxD71FJeVUVQWxXEKPQ5a85cftOT+ItVO0xZzQsVlwaLJQPUOmkT1Soikp87Qwq7/0C7I4ESMmve+4lPwsUC6A2XE3kikC/5tpsai9Y4O+OWs5dK6FayEvMmyYRtbiKVrjlUi9rwCq7VAWM9wKq6stNeN4ZNC4ioEaAha5OTIU7ftKgofFSXkTS2O6IU6T46sYN9yOOuLoGQafrOM23pUR3eUEJCt7AWBuH5IogwpRyzeqcxAi1M2cUBlK2MK3Jiuu+WVyGH9a4IS/pLne1W4BFUSZ2qyEndoa4YjXs/KKt9YtcKCiheHmFOUh11rUPEC5StKRfJ8SueMadECoVO98RCdA8oZKU67zgYXRAGWurqgzl8CPgJcyKxB1B78MgVu+4q/V1662vysYyzSz9ZYVQ1Lf8bIMZg3VK0zT600uu9mswZ3/06uPQnfOF8RLVfZc/G3OMK0o5erRuD1fPty6G5E3htWAfItAoji/mzX7ldeYzEuiwhRhvpnxi0Hffyz8ED68eyyD6xT2cXF06ONx2F3TNW1ntWfjfPMHejd9LgsVx4CASVuHsXDgznU1UNhz5boQow0TbHsxgFEMsNdcJG4txrWO0VZr0N6Q18Vc0MVtekXT1a3OFaPppDmGG2TBQY4R63JO85VsbL/iicT/7ZVMsEVnZlmRDQ5mhtFKTAlgAtGOQ3juUGVqKrbqI0nAnapF6EZOokoGPJziAN0bWJW/iFgSwXwE+193MzSk0QzdKePdOO79RS41tx0KcfW2TJ/hvP982AFBDm+3xbqi4nf2apdxvinhOK3jwgADc3ejpOvE2iDP9mYTLOTO8UZFVtm4ASXY9/TURaUyEWvzK/LCaN0UrApFnueygjS6AEAptaMo6w+z9KsGrdUOL2zxq3G7oQJwt7z7xro0xcq8M9mySA/uixZKwgYwh/TJ3FK8SbsAfEt7HcIgPyC86AI8P5U5p492mm5ldl9sejG0LZk5SFZ+0mAEGmAlspP2e8i8IejKYD0T/EXmefC0WvwbSDvEGG2/qWeula4suD8WXS6ypxQvBgc8Nml37Qsu35OICAPV+/s7DoNhUqf0pvG616S9SDPlQGGB93XaoO+6E6j7kiycWKHmMznAF42VtS78WZtyYamXdE3a66e0YRBIm7aYSqZuJZ9C5sKrDF4nxbZenS+4EPQWKkH1yiBt0mP5WzOY+5KEDNvqOGpG8o6XQU8vS9ut5/gC8mal4fmi8Lud7qC+tQl6L20KppbVNCSH1zeJ/w2h2zqFR15lXAHvXKt0jKL9ezgmQrpIseXKA+8omCT0L3ln6oR21TWuURh7Hde140ZxJWZKJ9Yu45mvrI8a2MI1MOKlyzWBvPHlM55WJrRgraJjm3CMqBB37HOQXj6w7LB5gURhTqvF+zxmMI7iBVFJG9t+JzxaDosg9SdxhQJ52GyhXhRghWlXTHSAHmeO5IChjjKxkyIH8OuAutL0o4bs9qdESvWTg8S7UD8vuTDX3QwtN33Dr9QNoa91xpiB7CIY5Epa1NpuSp0Td6Cn4gajXc6iMWrTOhJE0++1nE8dWP6jZD+BM5VYVExWXVo51tpq/l7PnYO1FVwfVKpxPEhLeuu9+CW1OdRGa3MmJoWUEeYbixlnmffluMOWVPZhIN0A5SQKFWmuaURxsk7r4ppAFVpO6RgZlZS0/t2lnbyHJrSsISffPdvQaLXQXsJPI1SvwBpRxXs0+ZZvo8dF5RO7tlFH+vVSqFqGm/Do4JnYfuw6A7tLw+7e5grLjwMZNjALm+pjzUPcbLLpeEx+n84ORtxXCUJz7Obe/bagUnUndY2RnaQka5vaKYppfzSWY8WE5yxnUUV+2TKQ9s+zWwO5fd2YbAINKIAtLL2wbbYWyqbvlXqldyDyKIBTnWwBjPKkw9ouGt5DdxJi5aCTOpc6IV3LlSASiRFQvPXDYC4UBcEFjn4dAwZCYSvODCFCqXSZW8+D8yebim/A79SuJ7C9ae6wzgd6Z77GnXjzocHx32iZoh3L+MwXM8U6xpOeKBQVwViq4zaRGHhjJSKA624jKcOeSOnJvPLU8JboRkF9j8VLUzFKNBhyYwF9QJZVY5SpXEuXjedolw3TIyDH5l/xFsxmbrT/LmsG05kjgL0VIZKEebBDcEzgopQQ7VhzmeEVXksuvypNn2rkhRZKIjqu+b1SmUOK7p04jKQOSsX+57c3MiWxepwNtcTUjv5kwCCnRm0vxQmor9FMSZHskT6ZX+epstjKYHSGfb9SA0kav03D09sgKyVBPFH0UeAHvILkewqmsNwDlBrwtbAEyHG8X2s3ZufqW8AYOa/CuT+oK1OShbsAelJF0uoeZfvFgyPgv31jgfIhiLQX21G3/yiPfGsDFlyLcR97bJVdEWv6zy//0Tfyfb/bEwHcVl8KoAx78YACyyKAwA2sR3SgPm9hDlSCwKNyYXxMeTKd+HibwBH2gpGpo9hingleRVETMucTMT5UlepkT+XPqe6t6TH8o1GO3aRUdsVL1atI7NPFwXngNIfGOAhk0EXJA0Y5va4WC9fh1ZR7R67SIM9mscDFcvOqbkErLVsEVx47XC5uSdjN5i9VBlOr8P0Vn7/stCKPbe7yLsa8Sk8kIbmHd+0h+lwIEOk6HNsvFwCV5SwwHP1f5X7TOLRPhyW2IOrt/rvA2XpugtRUMO4+4QP4asuYx4Vsaz6CtCcKt/ZZ+BYD9maPiZXnW5BPvaIzi6fFqD5mLOxqKhONiFIkAnisv/0Cp/wxLqptP3my/Irwyz3n8lLeYA/7HKBtX0nu1FBetdkD+VmY6+rVDV525u9s5CNeAA5VvzJnZa8/OIs/+N8MDmJYL4nVT0j0XD5k4Z+RxvgRYQif3EPhyEuYq4l/xcau2tkliK/N0erDTuNdy44s7RKnMIlfn1oW9s4i4UJXWn/W0Btoi7fD5krYSX4eFdPoduM5HlW62WL1T2JImQIUK1qHMHYMDqD+r9q+fowZY3mHr+l07TnTp9jRVeQ/N49H8vilkgZNaOx6l5Hl1ZboijOnHb273lhGp4L+dNG8uqIb8evrQfuMHWkEnOBmhoXLuNrb26hSPoRBx8/WB+dgHT7lcrlVQFFppeSnIdMiQeaSpYC1RUvAwMEGQZkPraj17g2CXBAFiSr5pb+1kNZToQmzVsR4H/musHjCKLwThxkFmVCaWVTQkbmGF5nNJWdez17dFKzuAzB/+LqQF/2cAJbS+Wk3UkP8JHhGxM5t7Jzr63J21ZAOMfm/8O0Gg0HuKLB9Y7MpIlneRtDei6PZx3m0xJHQT5qqllDLFXdpuOMRPWD2C2JzbzFWNCSFhKJ1a/FUjlFp7UYu7SmqKSdqKZzvO63sDzEfKwy/ZNfA9rt/cIizkBsrGr51pfPdxOCOssCA9b3HbrA0k4XcoNcWKpGkyYRdc0IjmneeWwJ5by1/NtNAVT4s4raJqlPJtwayvm0UioDH9gtEBc+cQnH400T2JvPdRurFiiQhI4o4CfgMLQAiJmO+GlPtuW7PlDBio2gbLSC1XdtCp+Dop2RcE0qQf0Jj7kGwFpunKi/bbOY3fVvvhtCGcOXzcv6Lh/eeyW4L8LZOP4WRckopwl9UaXDDUh3SX0CwR/VHO+BC2Qom1jfh9ZiAN0e18ngAxNxTzjoJf+A629MkzIsjE74CcbsvlkWdK1bt0+JHNoce2tiDTRv2VedKS37S9gXYvWPe9y2qHktU4Ysuk7Q7n+CbIgTOF6HdmnwwNd3xYSoImyJPQiMW7mbsgzE6PeTvTa7tWnSOpDYGsIIdm3vQfveziXi2RWnPKB6oxmFyYWkoTFr6delCMiYgjDJ2v/pJoJqqy5EAcQssX3zH6FoFWYTmS3tuAOzCR61Wwf5ghJl/B06rfAWbaYreUYbHWkQWE479pix/+6ybTkg0lfZ9RZzAKpRz2PaxgLCGK21mYMoVQTiGlQ5Jke91CFzYiWJjuGWxeMECHr/pAQ4NCdFC+pufj88r8QTOy1Uf484TF5/VomUw80/yAAlakVmc8mM+k8sMthYZ46X0ZiGOBRl8VK6DYMBWBQU0QMpK7XnI5hC7AyOZ+PDwoUeD7En/V9f/uffth0DB7nGOtiNHviGn1eIAey+EiGBaeXSQ9TlLP8pKhBuCuyuouNijimi1VC/3ljxcChn+uOTCN7aagGvL+prOrNEVY9yzQmywKHs88laxIa2aQ1YMpqMZ8vwjkhakFHCm5VBehwWd7fgIqPXTaAyC9AZOMZjIVnz3la+HLzdPQwwzxQ+b+a7/yV9MgXgWSW1gxBbhb9Teh2N90jaidyWiBJR1uk0c0SpFQuq5ly3en8mSiQTPTPTtHmJuhSXWYwiirWmxIP8l+gKtrNHnwETx/u9kag6cZkZAfwdQI3opClxIyEsHaj5CNugaYMgKfnPi+mKfc8TvcGL3+scDNLIbAltQ1zFuvmwm3m1em0k6kCN4L77X/2XN51KqI9oP5j71HkSowBSUwfOYKg/VueOITvN1fIeagJwj5ZDIREaBQvu9G1bq2TNkObvbGsBWVDo2DniOqeuE7wtPWbxOdFxq5GOn79CIkiS43Bw5QAUJDq/csL2zkW+C8zmy2cvrKt0i5ke0kbJ96YK2Vwe1XWK31Z+ZLBGKDORTRoXUBCEod3Ntbty+a8NDlpzZJqeZ6vJGL/YFfDuQHajohGZfAmICOuceSTXUm5NfGjEta3Uew8fYjmxnyHhGLEGZ1H/z1nqaCv0/A9sUgFqgBuM8pQSy5OYSmgZnfFml1ry81lawktEyVh9awrmhIuPKf4iz/3MXzzKAl7FjgP4Yl+wiRprDU41XfKuS8bLwpTaxJ07YPmg6+hbeoYVcoj+aup5dYEWDut5yZuM2GBelegoKk4owx+0XtQVChlMNntU1f/Sh5z2N/2qVHgMv+5J5TZBveviho22PqkB/lsOd0N21tEXGfk4Ve2klv4xXYiy3MKyrDvHJjf9RPAEwpRqvgzrLGJVR2hhL+f1KpnTedh6XyRDGitQ4C5AULhMWQy8iFdS/7BnbX2xOyOlQeTTerAKM6ziPcGKlgDT2wbFVBKzgpPpvflvrTkrUkgeiDFFrvjh0omn6NU0m/IZxSR7/70U9FvWoibCTi3SB+LHwfdZ2EZtwrLqHCSkavYNsVCrgR+vYOjUzh8shUYlv2kx01oagG0Kz7jX16XCdc0mpXWES8U66ZG2soXJk6NqSGy487pXfXmo99DnLVi/ZsrilnXzjrp70DOGm0hDzP4StnD/FPsLUjgG6byzdFeWArFPCJtXaqD1Khl0OAUieN/d289sjhtsvZsUarcJ+nDlGsrXYtGHZZTptrLupCm68itbz2kEYsrS51n/rd4I8LqbtEyaD7FJ6P/gqh9SgeuFPykncjxa3qzsfbUEjdudbI5J09sUMPRf4NSMy3pAwWxDJJ6DSDELDzv/m9j6mx+tEF1pkyMNKFckgLLTRMoZhN/Is00NvAPyrS8USQ22MeSz5+eGVuho64rU9OuAFIAMGtSlvzUUAacXra6t+inK92Zj/3hWSr0gi7KxYRsRspCkseZYbZVoazReXg6xRMP0gwm+zFipLr29lwhwoEp8F+3b2f0nA4n9wReqrfCvVoILfFWYXe4RS76bmkWlZmZng7dHjyL7FwgGC9iGTw/DnlO1w31rmZ6s+O9U7aQ20XFmDkvb/VtkurNdhxqtv8XQ9o5wpaugM1EQ+YevczHzSO2gnjQR9oTVzG2ogwtO0rupvoB6aNkYXbiT8dXgMFetOTpKml6bdyhMya2KOMn38lvVVPJK7lT9KrZmFWTPNVvWcqzvU2+M2qTY+dNE7esl+UXZ2nSB+b+PdlkKEuRMv7KLW1dK5Ew6dssntJCIOOAhwo+C7RNHb3hlDmxOeQra79eQ1yAZYccS77/XyEyk9qX0qbIz3qRsIorR5dn5YrGHHMZvr5fMU6lS+inukkfDj9LPSTGBmWEGnw3hIx646e9CDNXKkmpgmVB4Lfe/bQB8eMAyTkQXqHkXj7J27oaFOgsRKWk0oTsJsyneKV+LmXPvu/Gq6qb/9fLqQD25/0GsePuaL0+SWUiBpWvzTNphUw8PJgqOTIEDnVCm9gJykVl5yzd7IX13eJNATcUraVDF+qzOPtQE6K47YaOsof/2olPCfvyGsOuUzSULBCYKcK24DIY3cElMRuUmwn2PaZ+IFMg/Yg/vCtssR0O5rBJ4lNPLNkjFpnb6C+1JNv904BurWWH5hUFxOogzeCciwIi0KRqsXc2rluZL5SLyE47w5yf1Bo8hFxTbj2/qp3jA9JVvsv6LG5tWlviSuGG69ns3FlywAoJz0uVOWRrb9/KENd6dqQNWiXYRK3SkQV35aT3LdvwQO8BTfCJv+n6Lcw69aqG9Bifph+dLazTVP8r4AJLDdML9sG74jYXAHeJOHWv3Z+QZmjFS5FVw5MvBqAYy/9c+GkZej579ljb/vyoajYxUvz+UAr0KRTtVyg5jKvsqyMLEiFHZvVlSAQ8ZqywoDhgU9os960o3Q6QimQDGnm+cjnLOj8oaohe+VTVfH+fDHBTuytpkyeRFlft2VRgUmh/Hdf/ZsBZbJqT69pKVMj5aBobBw8rkaLHviG1eVqaHWIPyPY3upcrSDXfFE83bBBkKaukkYkk9ECC/xLIa1jxdqCh579EOHwgkmhdBy2EXfO2s1D4MWZIFkbt8Sjx+ictXVl4Bxsif2Rnix7mnM8/y0+DmDYYbLE3ibHlHE2oVBklBv45Nr5wM5KSiGPwSIwpxwfGhg2qZficA7JovviYc5F6IbOXSVveL36qgWYvt03yW/PBr54xkiUQv6vhzF1em2M5m9UUrFT9bs9jRVtbYfvtzBg9ngRI7GvMN6YppHNAETtRsoYkwMFydstMhWQVq/JSK3gfKUyZTFHAfpqpKQiWauN+b0rr/VyotdxVM3ws5wS+Cg33+MY7ga8qnkQtdVZLl/Wy86q58QOS7W1ykW9KNZBjF6dq5YDcEtWQbLP1D37wdYFUTmEhfLO/uRzevDkMEayq9IGIISOqW/hapznFchem4x90BB9jALdPVUNLvn0cmIqQLLu+BjHTQCe8gH5HGNUVcXVo1zCjpqLddzyMk3I8DdZfIrNXNbKPLe1V+kdQNs72mGAdqZjAY5FxLG+BXGnD1eBT8i0zXHR/Rg0aML45cf3LcSoWAeqKBGT53+vdYK9Zz4bdyHFfPROl0sU1PLZGZ8refJnLNuMF2C+z6iv9PshAxfjPGv/rL0VVFCh1VWXV789+juCzU85IlZiIUwEq9dFCkIfLU1Gd6/szwSdiHxfmPtd4qdSaGnvY/ZZex3saOV5g7OQmR5yfh8zyMi6Nlyb32yRUW/IXMZJMd0bshJLTb9K3ZkavSGOfURvA0BQSMZXOxeEgMxPMp/qR2jPkNAROLMZGTwDwGskoQ8uxJJZR7MzKTLLjN5lEUl11M/3GC4f3uCoDX+kVzuZ8XhxM4Z6Btc2Gf6tahY3k06hSLXSaD6/tQw7kYW7HPBwKw/xElHWdW+wfH+p8OdBGaPYarhOFwCi/9dJy5n9hqcFAvIJfY20CM3cX/Q+v/9T5wIxQoETXGHKWpFqKnOZXI0bA2SD5sf9k7bQMXspk/Cr0l8suQKx9FH3dqi+1DnaLDVN0NFHgvATpFqQsx3tWFcDOiXOqnWYTfWwbfxva2X5Zf3SrnFn4qqMqbVnd0DHzQk8Ev/77Tch1RM7/VLn0QJHFaSALl7xZpZcAOHr+J0OcVKF4rvCQ7+ZlUnf0g/tb6gbk/zXE3mcMi+A4ZyH5IldzczvLqh+KPyIpD4T1SJ7Oi6wTR7++FKn0f6h6uOj24zYjAE649VFfU9piTsImnWtyB7Bdz1Lz+BXb/6HFQ5JnKU7yweACkspeNutaBqA3eK50nfjCDNG7t12l4jtBdd3SmxJm+01g0Ya/QczU6gNOF3lFjOGEUQ+oDFzkbc9PjOQeLqySuj/gYBJy0tuMTpIk7fT44utDuvuWaLM/0xGAzKxVkwYfkNCjR1vZOTq1xyTfommtLHIHMk4kkuxz9IH4WWqFJLana4zon7QLHEQqUQk6GE/YQRvKqOAYMrsCNq8BaA/YzLzgGQmGFNhDUQ4CE345EDbV8NgmUHQwY6v9rVHpU+C5h53mj7Prfl+ajxb8vNBT8/jG+t8MTh4C8RwXksoqmMin7xPpnTpV5ZFf5iqhuV40IYvMHGfh5JFKmaZVSIg43pcT0lra9d9wOPD/aJ3xQksZpavqAuZKtpBbzEQzgAvvEgjGHoPnng9pOjYq0YOrCS0SKyYrSBiD8IMFU6bgaSNL4aHJW8TcDmG3/tVjBquXdyIh7sLpsSN07Ewg35CbClCRw87ahVTSALpHPXfv3s3sd+2GAkpDFfO+p5oYAZyfs4wkgpRNWu68WangQSxPq2YwkLKaqoScJnOwSv5XjfXpdF0Uj2UmwPzKLOZbvCtnOgaEKxnt/HtipfwiFFGQgTAoJ4TUA2RvBzlfIUp4fku2yyR+fahVaVEkGWdPzFSkELwQZ+57jKhQ7Yfyutfz3G35i5iAxmZM7UPLK7pUow663aWtmHNI3Avw0vTY4l7Dk5AzwjckUMG5p5FpiAOk8f/PIWsEMLsOrhqdMXL2YkdMNSvtcqgZJ6MxzbPng9/do8Ic9xE/WGU8Xsh/1idVolKRm+joBZcRbdjZHvLHjO8gr+utsfq6QoZrC5CtltRiC9GskwonEA82z0LsyAnHXne3ZHF5yR1a1ZCjLHibeOlTlFzvU4XpHxW9mHAcu9GfSJlM2Blcc42RBeITahWGxEKc7sfK3ZukDmPscS8kyvrCnxx47pKgLQRPBhOhsNMr7aEHyRZkYyJeUzPO61twv0uvA8E60KFnbse2eyolwFwLOeXy0yIeA78NQD/8m0e9OBIRKzp8e+4OIsrgK4f0AF9pQN3Oll1MuJXk64q1nTmA6XMBAfriuBeh+RKXBZn1uT7zSxiX7iUzBcEr33RHWDj4zv1BHwvvb+VzrXekEyCdp+s7HeYHV/QCKzgau0be+xrhWgZH3StwIP0r/SraF+GoCn24jiH2A+APaXjUI+AXB7OXN2R3LOtYeY65n0IabWJ/d807DcCqm5RoDHa2eFWhuxtLtYz6sBWy5k78ZCGELmvneRkdBhhpcKpIcH+f5nhbHzqrBlHeX3r+4nftR8JoDLcdhSwZxfqTH3RMruGz4GunhQBEkmDMVnUa5C+IhensyNMOhvPX9ocyd6cH9aay55bu1HA2aiVK37eicZDd7Fu7jGfhjafOJQ09C4vqdbPhJXCfF9dXCfc+wOxg20TF4L1zoq3RsO8dD38esS/WZixZx7BW+R9NK/uDk48o0LDr70VptlYefbtPFqtybuaQCIs0p9SfFSL0AkWpPLAXPNrPU5bwoSgKt+Glkd9prPKQML+OIsGjDhsRLdMjoX3qIlVIMVlA5vLB5oGGUe3hH7DVQc7jbci3EcyuXOgZ+FfPkBRytKOjJ2whX1JwfZb0KUIzJRXKwqgac84ewnSgSnyA3mowoUFqsNUx1ZD345XsaUxfxEs5zzIaCqh0J2Clp2BARhvGxsZKU2Q/Ly2lIM9MrFxQ0X0qSREVcLxiN+7RdN1WpGr8mCsedROSF6dAlUFSihTtzgA9eY3ZDZGn6G6y9mc2wnnrA+tZOzOZIoi8YRg6tr9eAaSmYv12ffNGfKlTpj1Hl7SfqNyx3p/4dt3Mnr58TGXDImuJeiEbm7vySDeW6x9TiTTUu210dgGBJhgfCSgDVBFXq6hRpDdkpYR6ZGhtSZYFPFaKzhN2teAfB8wB41SVCMhBpZz5PjH/ZH49dQLG6CKYHvRbPKtpulXhWdaajkZBuRTRw0WAqRvqeuCvj98/oQztZEVB5RojaQcTBRaofJJaTXFi3AeabGVMSQqgnCf1jyKMZ7OmPbuZXYdLJYVwEOG3xfV7CNi5orSNYyRapsTcFP8fO3yINvQifIsiiVDnOwrsBEiNpDsJB0f/xkoTyEGGG/pdDGC+Emssav43r1oWiJyLplQ9uRGhP2gZwNF4tycwKC7TqXbX0WBhJ3/xJptQLFIT56K897Dud6h/ax1jZNZi4PenvzxeRDrolh5b+gKC0HE+sRRAF8znGvxcpDQ3AUmxjwOIpa2nYoGbuNlRtVwUdJD8MaHzVcTPi0oS/B0pGMJvBg85K5d9+pg+9Ingr81Iyw6N/kdDrc95t9lbvRvnEQewHwVE44hQLpy5fEmRcsk+6fXdpwV9FFlBQ1VyMHj6C4mRDJ1eIqx/eAPMgdMee1aZD6Jy7ZSz+vg2NejhtRv2Awne7XTkp14k32ruGoEGZUEUDOTHuznRQ/IKCmwGFmPJTSWVoFiWU5dLog/1HhafRZCCdeps2vx3V4IzfD7/G1YDIuzXOAbdl2aKGT4l1Q/7c+FhHnsz6tF0Po6rSOV1twWTNNde3bY6eSVlfXCsP2J1+Aj493tVptmEvXx33u8GDh26DnQ+HcoPUGZYlTabaSm+4cITjOdA5KpCw25r1cM3bvSsYg9qOvRZ2ftNCHpYSrZdJWgJQYI6lAoMxcJmPEz53L+sDIqIOdodbFKsVZVMVV0uzw6x5QktDBUO4TOzZ9VUbgJfFCwN2+MfzW7VUDJTfaa9Xy2PqyjF3YIdRl+spRpj5ML5QMzWVXv6ggJucF6a3gq7GQNNuhx+NSBe5CjRYLvZObr36gGGeIjbkEscuOXBJO9u6DFlbRGY75N5Fp3nEP+/g0kyB0j2dPyRVc64JEF2dtKEYFzQp5D/pGxjL2Kjm6e+hXEq3Jj0tEfSbvj1j6bTKClHoAT1mDL25fcJzp7cMiyAabksbZudvHosFpKeN4V6c85dIRsO3q4uMpV7Yv+N5JjnZHTWrl06qaMxzdt5XKiPuUL5EKwJKlwtKhw7weFxoqgFW8ybyrIc/G+WUPEun/66uG2q8tPMtIWomTPKodzb856TgT5WzQgPc5nZ2CIuRECy/71eyU/15FG2tTpOdSMKxKCakI8MjcGiAJPR5SMEAA/gkdx/YcGFL8Omr/b0oa+QQMb6udJ5KePY7tYV5oVCRY0Hln6uukOut5svWHGJKLty3cZYmh6nv6+hnHB6c/PjfVACUZ5UIdrjiNDVMoK932C17FTXl8r22ZEKFU8vskgBiSTRQfLGLMNLh/mCy5Ot7WM1hQh5iF1Oc1h16EWyBdT19gMF9swkn06Z3SwYYyJa0kvpcFhpLlFiWwW2txq6wr8ITou9QOP3qtTmX8H7ERzHJ4aA4CJWwl8C1Avi6cWJiiL6MS0PmwYxdJlliaai6Mv5BUNZcet9cXuSTE8YcdFyrVTyY1Xeo3Bl8p2YcP7O7SXg3PndU7qlaUYLjqxXoSvps/g0zODb5Tod95f3YrSEkYyR+faIQrmxMf572RDx8T+mD5M3K3OpWUZmTv5OWjRtgsxRMwRlx6LIqJO56XLCF/WYWjJawC/IExnt+wqUblPSwKKcvdepAwI89izcRquWNqwkKUfP8gdoUcFTBNcsEd46bKG9Wz4GzVVu8DeZA9OLov9PXiDtkCNI1LzGRSTfSLmWnlHfivrdtfMGYFinu/i7ZQKO4Zg7sQTnKnIA4XHXZP8BLiTMs9Z5Jxu2Dlplv0HL7Mriw3sqgZ1G8m3efmG0wzRdOdmpFzGn+lOvxi1wAljmjcMak8g2Evo/yUCBnpWp4YMg0FA10scB7zlgb38VafP6b87VCmESCPSG+uTHA+cge2NiR9ubWGUARgKSqrDDsY+r+yUF4PluuHxdgshTj1eY//gBZPgHwomnqe/rd/P6JQi+ThbrZaqwq/B9B80Wf/1AfLMMkbjyb0oWcNMHA7c0SWP57yBuokCmuP45bzPXRSRIA/DAzMbTJ45ffCLjdOQvw+jwdbR/R3fAGhXDF4O4j2dUJvzhu1bXTcxw1qKktD/ENZHLJgr6r20WEyrHm2Zs3H9q+SQFKFqK4PRk2ASDTiXBH2VeDsRDbR2X34GSOdHHhhMeKAGGkCaaod+Rv8YdhFkDm9lsSS6I0rzTEk0vNzPRffiIH3xD7rqE884lntDuQq1LrhIFUgatLGLlVeipmNe3Pt4nRgM3GXyASNBs7RzQ82mwqir6XcRQQc3JN1Jjg2ZXhOMdwQKxZX7gYTBYQHc7Ul75t324Z7cxXPzVmZ+8jluVBAkH4ZF5xqsTC0XCyzVGMgsz0BrcwlVDZM5cmPpnJaR7Mjciw2P+ovuF1nv8v8un4ojs6Jwpu80cnfryFiP6FZ/JUAt5iFgPvxZpkqDHUbk5GNFhIIWBiysC9a2BCf12Hxmb93VqJcyd5g7BEOQjjy5jXNdEHeh1z2Fxbic8PYfz2tJvNa1jgt2doFKaF8bT5ooJI4O/n4A+NxGDkFZ+fPZCHH9NkTOV8Lm26fTworMjGN2du511o5Km7XDZzqcQZu1np6s2JZhId/ChTKdLWwUXVGDQqKasS02ZMiRsfX/fJLuFlbKiiujEIu/bzJJJkOGQ5Qi2mYVSfrJPqLtM50+V17+lmXMIJ8dXQCCrLAQoU1fccHkyK5FToPWukZKaVFYsmGG0XqeaA2o/Zz4pqnE4aJdOSca3wP+x1yLuV31D7yJX4iTot0fyDlV6xNto8CI+9q6SDeDmbCKytr2ba7AaYL/5iawYz86P6MoBARYw3pTqNUKscPxuOWSA66hwYVtN2E2kKMQOsK6F+UDcjKuHYIAScYuvAnYK6cIPNJEbNDJKZdRM6ZfNi5Hwu+txEbuKFrHqitvyKsI4LTy3kEKpbzF52IDC9W6J2rXKm3WEg5U/AwGtRqkjbtnj/QQXJWVZBY6KgXZoSrJAdZ5LDqZHNJdtCnnUuqybYne0+nVlFajjbRSi3cre14QUtDVtAjzMY7z9J2imCBJrbNtFHufO5zx7nfUusvF0A6QIeXcAxqrHJsIWGyi1tXM7y5bODUjf3rVaVz7hT3m7cYsg+INdOaH116Dcd5Ioh2ajMyXs6VNUlAky7Cpgyd3NRStEmZmHSgC3tYYdrMJLSvF+E4hUBURNxC5/yd9V8pQs5oo3DK9lvUnYE6dxbF04PPObLifBgrlXloNoz5oOj5YKuQ+I33T2XeE67KJ/LbaEOe+kEQ69hj+Ru4EjfAB80BnwcZoef/ueagPKK3w1+SW+lAM0d80/g0EAqIP0eerdVH/fnCaflwM2B01bYsWm5egiefoyNIcjpOjvsdpQHDFDG0xZbZ91ajk6erAmgMYmvKrhzlnc/44vlUOn7Dwnr7IliOq8IUl+Cb96/Nn3nz+x8KsWH+woOyjuKVGPZQNTqsCS77UjyrVZuI2fMqfQzltXzEDRDtUkBurer+CBq5DyqmaCWbLkuwfQNFbSNA7atq5dfbMCxPf+1sDvFnHgVuY4utfThHG/fFv/3w9l8mNaRAYhFWmjO28iIqtnBajRduMCSUzVgiJ746OIRgzZtSSaoljctOb1uGUbu+g1n6O1ba9ZllKh0g92vfhfAmWHhI0lTZZMcV6UoCAMmmbfotzmJKEMXJe1/gIRFo+nR3JdQboodQQq3RZK1N9lwE6UbpNbev0FXqhxhmamQWeoXUKEpZxTScjMxTbh9MpuFDR7Qz+/MiLjzGWY50HBl/s0Q9mozHvki2sdih+7AhicXhLoUb4iy9O0vU8fdvXioM86JR7X43sXl+HRm7lvHoCz8hqLvwLQIcIgA/zQX4JWtiCB5GkdR7ZDnni8KuUlRBGITo+T+77M9cl0IVpeW/1OgmQz1KuOBWIrWnHce0+or1+OsU9Se07Af49xHcw7sv2e1+yXpVyBfH26STIZtJrSrw91X+luP90R4UVft1GdFXsLbaGokUR9re3/tbOU1OO64JXL+Aiw11IFKgwrZ8JpGRLUoQbpfE0G14Xh5awgMy1N0WEPBg1UMrP3UUWet+x9P+2sClAikOOYU56gWaVDNlWLD2pNCB1TDqlCg/A9vWcPoYf5U88GseD3658ZMgs2StuPXvDNUdkS6Ui5f/FTpQnsR7ySSjY4sJAQZ1yShaCK6rdI+OtLZ+RjFUvZZ8LUgmXTJi+/TR8ch56dOsEeL1UCxj+ov/y3dwJsqlTbUgy5MsGNJKD5kU00I9jHhfPY4TjTbG0Xm6kI/c/AwQLs0i44thnkuaf0XdryNnYWVk80FnUCK4BupRpe0s5T0eh5pour23dOVgU705unMRk7e58IKfQuvBDvp9x0B1W0eiogYQipC7qPu6IKjfN0sBoCOH5zTwlJ6fpPFyCH+i7uxKlZIU9Lrk2pndXHAL0gP6CT71I6i/35Wm/hjAnGUPRQG7Be9SUJSCFEulssn++/zVCCmZKemP3QbZL/gsmLMZFYrpxPat6prFty7EBswDKLbt/gDuoaWHZVjVpCZRHKUerj1812qofKPEQjcvh7INhGkxWcMt0yYPrH6ACYFbgZXIN2maeGP2bMMXP4wejaRmO6aL3elq4RecQrj6bgidT2juDu/aV3sWapAc7AQ86osAE0gLFQfdfB/Wu3K9jHLD7aCS9t1wtyjpasoWTi4FM31tbQmwa4vLZu9pQm9cKAazGcowsIXdSnueazQM75TAgOKIBTLi9mQ4t/9ebO8RiAsZxPNzrCpWhnU2q65EUpmNZgt83J5/njOVEK6Yhd0q2oIMDrHmp03aPeIuKxGHCTkwRWrdDGp7vkHcNKfx+iSTDWtGENxarSBm+fyXB1SnSSNjZZDayupmwUBvYT8XCQomeHd7CoNN7eXWGoKlOt6Bxbgp/TmaPU3UssL5OOAwb6RimpSviEmAGmYinQqXowqNiTho1UFkuXFTgo1sdsaISE73DuePWc5tQ1wiElMwDMU37s7nz0wUOMH2g0htbXn3DBGPWsc+K2IAmfwrqXvOo63TI3QkzX/dww6Vg4dLOZ2rniGbT+kdPfebBFy3em6Gs7njl0qqxrINt6MGolcILniyeCp9ye7E/eXiLtDlT8zqc8/lLlDbipi98/ePQymRyMHG3AOIcbrDJ7kGDmKgxVeZdUkLzG2pHWPzuDw3dKZ+0h522hkadalBrHqagVFUG8ZWNE8xNcQC0gq3GYi8kikHNn4BI+KoTbxpRF4H0kR+wFxSWowngwcUQ1xEyw/vBdURiC5NzSudyBbAnPxQIpP8crA0slWfKSkYw6sJ5Tp/ED9BCL/uNmbpUYY7FLlEUaKZGYe1NuMlYtdtWhbQ/a+jx8YAa0QmBqNfTl+l5fnx6LYOAYa0OU0gu+8gCm7SgoOYv0QcCM9BTvb2WIsR8l8GsXF6ur2LfcwUBPXJlHTTj9PwIUk0F7u2LDLQA1RXbMBdu+9f01TCW2crrZBQqFSXZNiHwgZ1HifWRzRL4UMsa6icAlLZGCU6botkSt4ZiKTKfAp73GHVtqqDY6DY5BrEpOT82AyPILX+8YFn7ZC0Num+5meDqN3t8LVSWMpbQe64/uYiahbE5NL99Ya0+4ljRjRAxjXCnfoVMAxoUQcNKzyV8nyW2dih8TIQydX7JKa4Sf8h88B2JrplRnxpN+S+vd6bkJxMt73NGXOeI2KFbanxQ2JSsA4S214NHQvcCBbP3BmKPUjEPXzl7tlXhI+sXix3Mpn3mxNr6UN3PGZ+c6cZ3mQhjUGRHSe4P/cT/aoyBOOAB4X5Ovqm0/0xQh5PaftDMZzEkM7QC8P5iA6fifPNJXWp3h6bv5emSmR8roWbiDnc3O2nEy9e59obW6zXw1AqT+fhbsEgjKTvL33AMVI4PdOTI9I2+Zr+jmhgy2FCWUTgKNrkNLkZiU8IGn1fkhj5Iial7Od2Wd64NRfbg6i4FHInrB/thVazdJcuqjhc+T4fs9qfa8i2a/Hi+3ExiFX8fDdahqIUZ+yfg/jZx1f1rVamCkANFM+13jy+nUVjt9+7h9GhhXlyTCm0z6aTsnAuY5RtfjS6lSAvLkreqnpxWbYt8wGIOg89FzQuVlS3Fp32p6dotgQMSiJxqsh5xziTOtNBA7Bl80vvKSlI5tPCblSOQBLdTZ5QesyoBEYgKzkFi6Q4TrNk5E+mZh8kSI1hx+qLT3x2q6oH8RNaKvqu9JYfZXHT6xKBJVkSw4w42LtTV5CMmOXhsBIU4ihYNCgnXBnux7l6+I23X2H2YSdLUnghVKq6lZaYiPg4rtTeTpVmsNC4S3T937ZI1ccINz347ixAYRAVq+KS4vwbEsnMtyeBftaeDk66HgPMIZNLXQ3UtvS03T6G2j3s+YKfrRbIef4/BcOuXdlXovobsPUi1HgcjJgFp29CE2XZXwYxkxJpd+n2f/rbDQE7y/3UZfAIw+uIoUWfKdyprVgt484NxcAR18rLrcH1qlGTYeOS1WJtC0g5vL5c4E2BwkR3PilJwqB6nh5XdZoBg/8LHNOPnyd4vq0H3MKxuk3HhBPEKjMTtcyKE2ycfVoQ1Z82livO/8pRmXlqc/elc1Bo2/wEbexG/HXbjkxO8dLqbCzZl36Ki/awpxs6wXxLD14i1lUu9H11kU7osMugJz3K7YH2bZXGWHpOYjCq/0DRk++0dT1BvZ/9pmFl6VxmemC7XMSyFy+l4zOaorhSiF86PjCYa6laaAMYqWU0HLfZLtqoYrTo5aXWQvXCzDMIPAy6TBfZtkLV9UflQsIT9M2rtTaiyer7okOXWLDjq3eSuaVcSce9NWxzSGZ/Wvi6pjWbyex2SBZ7YP7HpOhhibsBPbfq2oNyiZ8CsQtRwDpzXEXP9/6hMYurSqtDvaT7HMCRVdAWFXfS9o4+4L5raYPnB6oH/vpddCer70blMQROuw1CD4x7f8lqOqLC2h4N4gGN9Sz2zAc6yOw3uy38vkoRoCZT9jCXniFZtzPlU3wtr8PBreUgdniztIjqLSXMduhWrLjOYTRr1s4nJ3/MmVTU8QwLURi66wD83iJNKL1Idm0yys0Gwp1p9bWkTJ/whHh+qDepCj4z7j/1Ccmy9ukpgG1+RaYiDjSvrjf8C33bcchqw4vsfnw+m1P6K/Gm/7jzeKfGJGjOIgMBE04TUGGvij19NHxvt31cywcuNb/a9VVgwKnVfDVvPst53sc5PYJoYAZlw8oyxSEsUruQz7ZNO7WzGWA/Z0WK74Vt59Tob3SjqEnb0ZGjPZe9MoBOiQoICs5ndCeEGgklF2+IHcZN+utF0q93yWKRyskMLsnPrBdBVp7TMtum1kwM+Fq4BlpXdc8WIT62+3sA5nAi23jw29cySCMTYQXnZ1K9NUwgGahFK+ZCHNti8e0kH10n+Aanon0WeymtEKbQcbMVPTFBQWQ8E4tcvHqna1xJ/sgqbeg4wfFh6F3qs1py3mitTanJSQtdwRiS+kYB2VogZuZ7xjqUrD8+qe7SrtsukfjCnAEf/GLR0DsT2dLryhBX24T798MXkDNIAnqYIWmXSxoODb2d8FepCXfs51skTpGBwjreMs8ZSzCKVGWPTtqvPMd8GE9+SI2shOm8uhzlqnlUK9NKN3JULaLstDxTBwMqisqwrNJ5lncLvpuT2iuAK7ua+XTqpPW9BDQSSJ+MXo/My2Xrn3ssh0RuCyc4Hj1su4/pX8e6W9Z835cqBxbZhAckfFPPCRd0LSsI6eOH5mj/PSu64s/0StArAQmVUvtFhj3aTGq+T5F1SkBOzlsMbADFLF/NG9FkFfeENQ+Ex1TLowdOlYPD5wOP9V+pFfMnlT+YftMCDjsygV3HGtm59t/ffokCqYlZuBNfBHi+QUEmwN4w5zg+cUhXucy6TML75CpRLUcUfm9HWeg2YF2nC2h8FU5998y6Uv7DW6Xw9tRG2y/5deZG7yr4w0et5kF7qC0NX2HwVTylqoxv6jt3sWJ1hVuii7gytT1nDNn3cCn4IdbisQpRjZp0lZ2rc1t01PqR/VN9wiHojUYmoLEbXcPAOKXNJ8iTbrEXuKPkaj5QTEjUhj+7Fwlxgl8XQRiXVXgdut1fKcNwrBVmXDUMzVxX5Fm9I9bcWTanKyeycaLer3pNvEvz8Aa0UmDp7fsMmkQzsbyqJbbmJTVHTbt/ga+oOHGyq0IakNbzXcSbH+R8p90AWCoJb0+ThAf7Zhz/uTcE30xcGPyXSp0wVVl70OmZQPZRXZvCvRlbebnZS6oo8hji88EGOTJsrdNLLvV6qhUZCy6ztRWldFqvpW/c8V0umEUat7YR3x6DDw4jLM9omM8pujnzhOI4ynVWVIINkeZMe1eOCj63XVBIcXr8WzTRYWzsJL5TXVbQYYZ1n9BBAwB1L9pAaVWZMZt7cL3t6s4v6TxTbr1NG8zu3W4Oov5RivopWUFKb/M5mXOhAtsGd8FgQndp8s4vEM/g58T1MGQ289TQ7kDoS9s1vbsRXUVFPn43y7kSrTKJTh/yg+D4jzBGxnDeJ9thn7/VQgza+choKCgKEz+PMx5d30AKgDEATMnhaeIueJm8Y4KG60//hwsQrjSbOelgTdFbpVhg6WO8ag17NxZQKQYHNFmCUtijewtecCx1Jy2V4pux4PbrBLg6cTVe/FtD0XEe6D/mCsiqLjrm56hSosg6/fD3ORnuTxJLXdMrCO9NadRbqKuLRDZ8cPiIfyn/1AosxIAmirmP2epHta3mbFX5SfkjEpGl3+Yh89U3pmC7q2RbQRkBZl5RIqvA51SywPsu/PZq3Lx04oXwBEK1qonyaYHKDNUsn0tUkgrxm81LRHR/6ebh6hNvbjMz2rOfEFQ7Z97oy02M9wWtct1UGoK5kOTJ50T0K3IWjdYld9DXILFVqRvYuplvuHEhA4PutJnH4DcxWvurXfud2Uw1vfa/fjmY8og4wGIZ4YEfactvNUVob/dudfWzT1J9vlrLqCTOmZpDPn1Hv+LV4+o4lJLr4aal7FZqs5Z2ghVfEVP85jt/8udlJOBI8kqrZwW9t+RFzVI2suMXxhuenVuewsKmTGWKXh0++Xp3g6EODM/OS+B1ceA9AgHeAtZ1FjMTz7DyNaUQmlI4ORvhGm35NxgwPfPUTZHAN59pJ/3cYeRQbceuSa8Uzn0GRRVrGLxT+kDAbe3OaQsFmQ4Op0CbpCUMS4xO24DsWmZBgLI/FwsIJWJ0XSyOizYAnqRwGwPt1WyW7KN3AvfETfXXQlmiToUoyDJzweTWxY8Y1OAt2HzsGdboWywS2lejtkZClw0m1fOSYhTa9O6p+prwFQCDaYtpjzqm4+BL4oQJRLbmaXxSei48JJKk4041hhrBs43JBCbfVAxPPb7aDPrF2nx14LnHgJluTpmt81bdN2p41gbPCCOQiLJP02mWmrA/x5VhCTbxPbAq/S6lA7Mf2V5k6/tKcytcZ0D2xbI0W8+McOBYo3wmoJe8G+MZn7ziCT8pNMqkD44VzgiC1fx19if81eIHEJVhcI50g6d1BWJGPxozSIPxYrxNTz/uPvJZVBqFuk26L6Tk9/bAnSBeLLj94U6RpPjjq0dQfikeGioJR2J0AAuqZBLSSxyox3sJdj4/di351NbmQa59L4Sld2kaUIC976uPnVoyL9lSXvSkYO8Bcit/N/FgjyLzYUwd4W36JkAckWxlamDPgAon7GpIERU2ak6oWw/nYuKUDA2S/lAK/CQHMBUbDv09XZvhGpkYktJaYOvOxeb69wkrPNZXh+kxEdvP5oLyFzKyhOlbJx/t0RYGW3a31wp46mXoTcvtqZq26vAXTzhlVO4Q9ZiuDV2K/ouIz3RmT26jnJgp6aTXHzCha6KYeQ0aQqShxMYh47YahkDWrBJzj2vmWj+8IvlVqahr/4gTggMiQ1HGRPfV4J/k6ZQZ8FTs6L/G5ifWp2Eh9nwJJjp/4FOysB8iwTXzQex3WP5Z+sOMeKYLJJhIU6bDvE9YPo9VhZr/4nSNx6inZDB435xjNlRl3/lmci3ya2TtyX8JnYZv2KT5XSst9J404ftjcaPVfPVPyT5OQqRSuAZ0b2FkXUAmu/eV1jbwyts8zBAhdQrsPsdyL0dEj9mBeTfY5fC+8vTCQ/5WssVnnU0qEvjWrEEoqCUmi9UZmAAiAWVsCAGJT3PZrOaQwZazq1RxOxieup7FMY9rRRX27h5bgv3c7QZ7J29+QOygyTMlpmbsFFr1QGGCYKCYgIHIjIeXMfEs1xa9YO+79mz0129MdWrpeYP4x0DHi0q1Wdvr/3ju6sRdF+Ga7+C2ufvZmtO+sE5Nrye9A4vrQDty4yxo7TWxbmVoxfkbDc2jM7CEy1gdPxLuGZJ3gOSiQ+URXNsoowvYhzZ8VH+qdCx+HuVw8fUpYx1RW2+fP+KZXNKKVh0IIxUopmzNtgz8+bN6OJjEbI8tvC4je1ylGIZXIF3aEN8lbbByAqZ6u8UflBRlbv/c/TKgA3UCBAR9s6ioxre3NVdu9jijF3LZ7LeJOkI3gC6PgzkKkDUZm2PZCP7BG2jXlXcwWU5vFRx5j/JxUww7XPsP+c6ifnipeut9ot12sgSyvU+emafto17UrU8DUeCMhnMfmioRgTsWo1onQwPK3fPUGnyV49aS+W9cI6nlEx67on7UEtg4W9Y2RTUEdKMnWEN4/aU+CVhn+b2wSL+c4S0+Ms8ybC1W8Y52f9gq4ua2Q3YFTKNaTzkwgRlA9zYTaP6iMeIGsvW8hot66riMXH9qU7vbI97jWpCn6XJRnlIX3sq0OMB65/hzEeAW32TQlZc97fg2jC5XnOxxSwjG44A6qLdBwoxSoqt566dAuXbdqykb6SOi4LR/XNkmgBj31L30t1fOFXvaD6xtGVeqVpuOjF6DjyO5r5d2QQb8lN/bo8cO3q9nwvAR0KzJyo2tENrwFL4cFkD5aGAzRGZaHnlByg7wxk6N9I7DuP284tYV4vrlTNaVhdjfsmNgmWCDya9zXKva/vQQBd+xPv34DMs/YZQRB3Z9KmhxxddV70LLRutyEM3eeiofE1HA87LXzchuXqztyWi/XinffQcjJBN4YVvgOvy55aLwW3CiYTATEHQF9S/mJy+IF2mt3I+XxrCo6ccgienScjWg6JE8Jynqs4GNc7Kb803RWBwNHU7kxqUTPa/CV8M5+t+fq8VXE/Fi8tpPJLm5pegflgDEWc17IOB1X/zPlykuEmoc9JXkKTq1HjZy15YS5YzUOulBysQOeVT5LmTl4pLJ/jhVknb9/HJom1kFHhvHUyPvCTlPnHtdN+M4zQ4cl7DGZt/+EJd5hERTB7EKaL/VAp8BOWhTDzt3U7+pxVuIyKNU3wGzyUdE4vS5uFLOSwFqz8mdLcT+93qWBRUC5/rgTNhpK2kFwoseLFyhxZGHKsHiiP2FiW9o2o2ESSEEXAXlUp3m/6Akmsl4P0Ju1/r0fv/Sd9re1SZzT5XcX2eqe3zMwcUikdWXUrdfxWiHFgAyD8BnZ2Y5JQ8ul4KrINNl4nNeibysliKpllyKrVdaKR1Tq/i8uOMs0H392B9C3c2/OXPYMqlj0dW+zKQTvyZI9hOKfd6LgypUlIe24pMVO1N3I6fz81njROJlyja8a7zI9Up2YuGJ3kqatGOFfDRKUdS9/LdqoumT4b80A8tw71PqeESyUQWXc0f5MZNzjz0y9+zop1Or7y7hD+CVmr2giuBNO+EwSBEaohcxajseP1DxBo/fafKfNkP7C+1kMGHvyTyUb62wQucTdzS2rx3eFH1y8/QZU455xdCoXpLsfDArjYD5qIbIvWObXqEiNtiNeQWF8mjYbzwUgX09F8VZezWHMFVthhcx0olxzGcOFZ5dK91prWBZX9I2r/yLe5JXdVB4bzqyx9z7wPMqpPfbCfxhRyVtRU3dCOX37/llodNMvI0yKF/gcd8oUSDEE7XsqHbnqbkERX54Mmjp7Bzfbra352z0R0URKEtHWotuNs0ZHewZ07cuOe1uKSAO0tE9KNgKgju2xRvzLhf/8HuxMRev6aBVELOi/Bg2vA98S8HZk/A1W0g9IeOCNgp//8vxyiedouvTHe9r/895IDN4jcafh07n3AaFk+fVtwlcH8c+7AAdmtS3Bp/8TpZLdb5r1MwdyCBOQ5mgKs+YwfUM0e+WZ76fdXA6gVNWF2nRFr7FfD95lH5GQEGHpE0r9oefPMoZKp2dR4+ZtRgcG21zE9OAgwx0FF/tm/FzPuyMF9qhiYangLe2Wybdukcy5kv8Yx9zQDGOHoqR8nBeFk+Zxo4LuZy9lZkX0g+/KSjKFfOBBHhy8AH4XP4qGCD7tYzh98GvP9VgG2pw92j5HBwP4grv590fYhKrgrmvwMa5qTgg/+DAIkLBNeF6GiORfmBeIUEW//ER/nDCoDttMGDysTmebRjUlClwpWDXm/n9f/4TfLlZNrvgY4ccRbXh823muYBb8Ismt88gRyVtGKxay/9tHnWwA5IoMyBEAiwBzkpAsjbD1X3kDOo4nXHHoc1NUjB2wMwi9Pkco36BO6PBgABWV6AJVdPzYBds1wSy02uXoVda+TKLzRe7rbEQyKTEJh9Wh/cWKpDu9vK4UgV5nEktY3XqDefpev/7kACg8TI3yzIlmx3TcJ/0xPTuHNFbze4UZTXaUiTGE7areZ2jZC8lM+VSxX500luhhJR/L+QiNSj9kKgd3f/Z7gBAV03igDB1Sq54d+azvGRXYN15xwQbi5KA+00x8cqmEfvWRamrr8snqFkOxGNqRCPINxoVmKnw4kmLMIRzO2vwfpCupfGMmMz5QXOYysq5LIwUOsLor0hGHlyWUblZUY6lT+Qg7RBvbmvZ+GgHJgb+LHqSo/Hiur8CWvamZcJ15lIeELEUVPcX3zdjq5ZTpVjfV/XyejKe2jm34+czLRWhk1+hJZqztma6pbrvFoN0GfoOcF5PtpYygHBBPpB5hNq3Zsh1R12Gf0TpOPypex2yMlHnPDI9bmBwj442G97IiGQ0XswZKmLbiAngCjXEI1kzbCrWU21uemz5nPilAvEIe5qHYN/4shb5ILXNa9YE1z49FZ1PaxsVsReNzLbkTvqoPepcIMGbvwZh2ka0M6oASfkErggPcIH0oSzicNLVToFfafGQaArAxiJd+6MOG1G57Avy3z/0CbKOMYJFqYDB2gFh+dbK5DvigSSN+vNDAi7VluvycKBO2/QBGhBZHjO4gvR1prFq2Yogs+s/e4hVPLTgVR0wM7EYG4mJ02wdeDZLshLemblvtgRIsQ8spgPyXdtNyLBE/GvSLOslNBqg0dZDZPTnqFURNPvNpkVNgKpxhid2oUz1O0vISaeLxpzv0u44Pk6gCGS3nOJB5pBHsiiwfDxNtM8tF8B2eqBSbsRgKeKekmVC8TXgbFWDcTryh6CX9nrFTgHQrx+W/lV/3Tkl/dLqeO84ivtHAHfJ8wIpb/GVM1SD2KjJkm0Dzy/IXHkZIpDoD7Hz3JxfyBdRe6a8g/8BKphr8kQyLUsA1GJMDysCDNgP40hB3Vwt+Sq27wITBheRHqy2ppMck7oLQ2XttsXRmJGkWmZlCnHLJpL5xHPzEOB1YGk2LAfn7VcFNve9zhCUyUwbryk3PGMw1kaYv+PZUI/vNm3li8Ib0P8OiTvjlX1PMKYIf4ou/oZJ+Tle9ip89JcRkEbyghYP4IQghw/5nECY4U/RvZeaKknyI6Ocqp4aGreQVGSadD5yCS9o6fJXHgYUg5Th9OoEo+1uBiVIGBsJdsyR9s83/cTfa7f/tm24WsI6XHmW3xBVsZOKWUSlVINxPOHQS9JmWq53YiMUTV+Rdzn9ZSbhYx3pR1Hce89rdzWKv8WM7Uc7KR3wnkhj+YL7rsLvHniEeM0M/dKATShMyKMCu2LB+U9sufYtANz6aWQZxyJrLjXbLwqFfSNW6L7aUQRAhi1iHb94sTCAIO0MoE8dfZAMoDiljDbhzXb2PuW8jXy/R3EQDAR3U43gZivVzuKU7Dql6n8vM5Fq2XVFIiGbKesCZGWVRcG/VtCJHfF7ozentOIg7fC0qs2f25SDbELdurAa3sC2Wc1eJZpYSUlJWc6rIYGnaeDkUoRQ3EuMuJTgFgDYks6tvTUcnyJG5Mx2s4QOYGL1IChJEFaEuE7kKU+0HwSRws97utyiRcWkbn+DuHTTf3VnR+DG9rlwp/qzL8oGBWV0g/OjlxhK3zt5au0GNsR8aiqR2ed1IlOYqpr0Jzi3nyy2PFN6aP4WUwrQX8OveXXxVBO4x4iH/2vDPtmYv8KZ89GVz3ph3Aqrzi2i0w6iaOjVUUgOAEVHHXefZdnMCkEzqy/1YdUakmV7Je+xvs2GLPuwqfe83z69R01Ub1sSi++oG3snvgcYtEv+BK60VrtmMOQh3x0tW4hChM9lRWVSfnGcRHML3b4EfSPPmNNaqe6oO04RVwxPgQc5sw/+j8mpzuY9kiV37Du97wOBy5emV5kmw/3hkmG1tI9xBQxC6UIygwq4lb1L/DEfuXEj/d7Tw4pPbeVFT65pnT4IjGrV+7kHnrXkP1g55NAnGIBdAOaKP+CcS1G313aTi+ic9caIASiZAT0k7G/pYToDcdmO1R7aO9Cj5Wmmw5caFb6NUzwPeY935CnATidwzi5OZkWgX2Vy5WdH126eNsE2gr7fupPbKXTYZT8TFPe5JQ87gK/R0Clm9hgyvRVxWDPZphLgxagQ6S8vZI5Ciu7y8BknbblOTPV0NpcEd+5VZ6WVnlpvf6Ox+WoZTtnxxgZNy9nE0CJ//eBzvsMDOQfRc2mItkQ/7psAiPL3GjlW9VoDruS9U8kcY+roe8mqoW6Zxx6QkaYpgn/+1jVjYAdZBOmQbF4vu5bt5VI2h0ynnaGCvQD8TvRLa1zkcofNnOV8y0JcV4ZprLcayjxxhiACoLOqB9vgzd03cNg58GLA8b69Ci763YsHN8WE4sEyOEDQwQXUHh2ZZ5cx3OMGWxEdqkDtw0BNrkcvAtq7TYhZJzwClCceSrACHNRuBkD+0/S3zrYxmzX2/H4WSF/RtMTXYevRYg/aUOMhmx+1fJRgqTLiAZyE/Pj/59YWmkdJxkyoImUwYgt7EilaJ7ikwFup82lTMt+7qa4cLX9Bii7LCS4pnKP6rSHAh2rDjootaf01gZYUSEiu3/enEX/7FuDwGzsIOGk/7Efz+/k/5Qq31BPp2GtAwWN/ZDkq6dIHkCI5Ajjyot8i2TFM3A7nLAKJjKxPdOpWp7vbJ2SuM5EUpaSa/7OcLtrJeJpIB9hxetV5VlioUStAtTjBF2/PHVrYVwj/afvsFdYUUGZWIBQNzGftegbvtqFmOGxBhPwFHwEXlu0atxOGxS6L02frd3LgmYpPZkyOVwNLHCCVcdYighEb4H/ANbBCfpgqkWv2t+Ncyr8OCtwagdPskZ8O5QSbG0dJj1IrmyhwtPtqQEiYApGN3uW8cOHKRo0nAnbbyYdcN303skqQgTyfdlgP61ol2szy/83JXODpJTTckiCwDaFQkbQpCp2JvtQwHxUfAHieQd1XPnN7IrnMjFa+KRLEwJGaqklEfWHdngRttPp876hs7rn3+cSDAbVz3bLtZqrz2BF/cGxfuDNTRNPVchp2HqFSKjUN1iQ+LTSnXdIyRwGdtSQauNZw47tD8fmUUVtCu7YxWi03BYZPk/zUTFQ5FH7pWn+0RTOQIUwYj5rQrA20A+rdY74D5jJgM+tNYqonnt5Qy0V/AUCed4xia6m/WHg6yq4eVN/ND9GJLcUVCRedcfXHm7fpTNuVex2T4mqPelodJYVkpxWVKXEfGKY3pg/9lyquZjnIKHeuRwCxe5SDPjUc06TCQu7qxi15wFV3pjbwOj2UiIHx3hiiHrG6zN6MF09WYZqkNcvUb42nUZfOjwShjBwAdaCnW4XJsJKEFl8BDw+QjF8VC/r3yCooj+3uLArKkJAHmu2rUE+lIk19Qhpqzo1E/wViSb1XsWLuQfSsqj/brLMvx9A9gSH9KXUfaDleXgVZQ+EiSatOzbU9vHxCn8sOCI04cO2wucbZVYhXJRFOtqf1SSt7gk9SPbm06PwSJ98x3iz3wVCvQfQM/fneth9Edf+eOjT6vl754+xIGCjZZxTsX9H0bOZOgPTWj/3c4Hfd3C7X9fK+MDN4qx9bqLXYdQSboHrjvOoipFp8OuTNEeCfnoTV7fHqG3sVCpo7akaZB0T08GXNTvKCdN6m3Qvs+jGzOxRRL4FpAwb1U9MgShdcJ21v+jP5Rd+ne8rhmtFxd91+XgH43i3TiT7l4Yy5E94m/IdaLnthNEbw63Dj0knS0pnmwA/k3UacCTM7wDdWSLxaQ9Yro48bBEyKbnjC7C5fz5EgsahaXssEGjOUKLR/2ULsxJTBOCZZ+PsCKEbrbjOql+Qf22QEc70jKXOin8KZZThNbeYp8OviwikeJf49TOt5QKKbK/JfVNd/42eagSHK0A1verUYOixpL4sZJUwFXFocwGqwyeMXiPmvNf4f/thsjSJ8EbdwLnFvS0ruXphbjW4wpDUdL+73QXwixbPdETSTrpL2TXaR5G71btLsjqO/FYyE4XCk+p1j/m0TWmdwrvwNSUIJdUQbDQxvJiIL+sfABh5zR6h9lAX8l2EO9FWrwxfA0bkTzwC1DSn1iscpa7L0L7kASN8RpLAYpnakXoPwwoh6sGVk3FDWOgzdZ8FyrbuVt1AKyF2mpPMyeh+hWWdwed9A41VMxyp4jsF4K8nph57EmCBTJMTZklAk/HVI8wUP+rq0frd764G9gVcli7UPjdjXNT4fEIBsREJEbQcm8i1pZXwVd9gI7Xu+XINgp6sZbZFKxEo8m8io5C5Jnb7zAaMLZv36TPRdIsr/ruPSbzrmjcU2meoxCbhnV7pp67StngiXYfw0LCgVC8GMxHLznxITW3JBsbZF7pv903r288p9TTZj1UPJSxcUt3v4e2sq3bVlx2e/AdK/UCV1r9CIyPVIUQuVUpOZlec93qPDvkLzi6nyzkcKVPhML0dstEJ3OuUJkRERNcPJFFUaqSiokUGX6YS0e31xnvTbichyhP34N6JeTeXOtbVB/fAedm8M3rxbQiL1vWoCt11f6TOE3VHEOCLJnGXFkzX1IST+ejHduzdipZ6gXNb1gwBWJc92uc8JRKku0HPs3ZhT6OPxE1zNL875JTQNPNoOcn3A0g0ku4x4ho1Zy9Ficq14ToU0F9vOWskVBGReBJ1IYFQ2RwYPaWq/IWYFXMXOFG+QGhLLfEm71bYYKabmwMVMWM0szaeE3jahen6W9iciPJbo5tX3iHS524ohUEckRDyNFrui3fGg0D4ZUl6UfMXq8w1QuMgzqdyE5U9qhY64AL/BAgNRHLqDtUTS++B0RISNaAjFdglZonY1rZbmgl3eb+/WgH2kBL8FGW2cVL0e6w04YgOFra78CfirFikaXqqgxKYXalMF5i/w6JjGnRkapbVo/7QLKNxQYreA2CguZIz1WcJNqoFumR371oeKnnYLQfWpcLU/4Nyc+VtHlF/D0LleAITI7eytuZV3wX30b2jpeHA5LN9dPhGAhqg74noZiEHQq+ly9/B5ANjUmpZeWd7ZVaZCxYT6AbUhZlO7gUhckdxMTvIkAzCSl1DfgC25hsq1dTINRYoR5Hhz3PnrGr0iiAwZCnJ5KX7ICLR0CJcw9s7NGlyBDlPHy7DoGAiyCyU2vH1X5kwD7expRQzbBTE4tmaCDvL6pi9Xipyz+WRW17Hk4iVPVBV8ghO/xUwmNWxT7/uASJEIHVPgmkCy0sMh9kcvsvnwhUIwFhhZrzWpTSegnhO/g4QG9FusZbbUyZWkk4lGzaC1XhyhBDyI9fGl1mz6M5nkM0IyfnyzfnkRgPAnw8CNkpadb79c6/+GcRaNuAxZejTfLmB5HLuJuooxwduvybePOTpfyAs0qx5CufUHOHEapat0ng1E+PItfHrPdVj60fIBsBrfw+HEbcbJwtl7oFL2bAGrytBRIaPVc/ffJDdia1jV+PIJiULmzCsceBWU77T8FpxeGgPum73CPHaHgAjaKrjj4yKiBQfI/GYIlgzNwYn0joFHDjSLZDYms2TySeSoqB8DDvlbFnRfY26X+ppDNFr5pFaGpTQQOcFn1ZfochGXJguXvUs/lCjkI+KP0TRfMx2VRBaihy/P90pfrVD5nLjrGYIyvzsUh946IvIo6VbKRNkjrHYJPSOMSUX9x5AfxrxzlIhJJ1OR9XxtzXJrekjLcIIJv2AM3c2A/a87J6ykC4bTS+YdhoAqePDnCWwbnc6/GPuFSCk2p5RP121qLtKFDY/9XXzRArndWsB+yq3K5E6LJLNCaSOizyL1L6cWs5/FWdnk5pbBno1Lu4o8ZY4blSSmN7L4ARpoYLA2UuNBD1biVIK1oRu8mkRrsxqr+FvV4euh7QRmSj14+UXauemJc3GP5d8oYnd+zRbrzAZSwzpRaMLKqRhjgZ1kytRLREKYaBGmyFY82Kl5E0MWVOzGLv/rPDzvgn5jpRjpYdxjjEUNPbImHPwjZvTxV0Y5QT1NzzyvfHh1ZVwjGbetju8drBq8iLHnT3QIQF35IJ/ZU6M/YDRZ8bLJ+CaVyh1Jilo7naP94EuITKHFYRC3uVPCpgMtkUp4Vq0lRd6a6QPP5iU9PhFb20pG5cYRJY+mTBve5lhiVKbQ9Cb6MUg3ZgwURv1P1Iynt4BJUY2naueis6fmW5sXf9X8srCaj/zNG/QtpocWKtQlFVsmH+kCzuSiigbCnwDz69krHrnrZ4J3lIAAq1WBW6dcOm+4rPMDhb+uYQtTQOCBfFc9f81GSWYF2TquKnn7G1tjJazu8t76ycX1j398Hti2M3WhSMf+y+K0qC30/W16EZ81ll52BkW28pJxofN6E/a5mvhX9DVAXUzmm/UkefpIzbUmk33GHm8ghYgUPjKQj1G7SR/WsaWsnyk4iFXaSI+YkCUeCKNOfv9E/YgNg4eeyIz1dCtz6MBhj46cY4aR/AmbROzQwO7TnRinV64dR8CgNl4K4hWn33TKfnmFclhYiVS02MpX2Q4t+V6mAso93lyw6hO44C83Id/iWsLBhLELpKuyu9il2KEAq3NuGMmLCdIRrLhkSUjKGEfyxir8NvwVauBZBJmPz+kGg8fY8H+ktMDgYx7UkOf4yA8iJTCIS1z5AMA6EVaay5SVWgvVJwv4RuvEjLW7pF8VkeZK0A2Ffjr2AxyJEErnA1YpRaXNY0wVSQo1/A1XJptxSjblv/ppesChSJlVKHCmR3J6iKCrpNQFXsMawrwWbrVhrw8GlNED1nv1HaURrRrcB7GbYE7Y0gdvLIgF0IArQKSOABEHjyjqjHQGwlOgv8VzGm4ENnlPOhKwlArG0CRPJPC6zz45XpjVMcoeS71jFv7cwwz0EO6xQycGQKvIyUKno7Kvo8eN2t75Szn5QH3+3/LKlX5+KDeKdkD+ZomemywRYsqEBeTXIQyqjSlJ2qnuyhXgMLF76HocP4dGoOvveOG49kYGwAN75DJae7/A2OkfNbRIdKd3ybWWRooXsw9/EBsfZDS05WlhfLxtYuJfbHkzthcWk/thIlbPSBbku5RawUFCUVONTp/eD4ZOFRYBY0S8NnnIYmESZJWZC9Hs6ucKV6peb/m2pdiy+YnFBIhT0dPJvmXY9373ZduD/XIvZ5aQqhHalq97IyXhaPOn9hGvukZJZ7q27HNPA+GVDqRq2Nr30Y+vbChmsgTbnnGOlpQ9uOYatT50n0NGMOrvqQEfI1EUudbxZukvJ9v3efkZc8UDxCHgX+AqR/5w0MlQo5slVjVSv4xzQKNdVim2vNnYczZwy19CXeKkviCiDWygsRis1IvG5a2hNxoLKb8IhQ6E8b1LWCcIRfMAkZWC3MDu61fG3UBt3t3JChm4ots1oEIgn+ElZacQfvcFBkPQZZkosi3YHUSUMzJGNsP6Dpoc5QPCDxRsvxbpXUggeuomd0zoBKV5tNnSYClxVSDHSwcGzBYGfwa1YLHi13ym7rQ+OE8cg6ZDAZn8Vj0CSWRkclzI1hlgkjMzgtYehz4FjL0MKDdiGQvB6cF8RS33yiqd6T5vQtFEyITS3cI5R+1vuKetmlQ0X52FmyNxn0/s9VXMhQH1icUUB+b7OZwc5EWd4/h0C6HMx7diycoR83FYpyzEQj9+gwZWEigXUtIvjc4gyOQiMbJwqi9KFhafP8LQo3fWx95yeFNDbLDX4oDBgkSo4qnWWjy3zrwE9462BMpxxh/ePjt9962Te81vC+34403OA7qNkZvuQS9Sg4UE18l6pawwzJWQk8H5D5flov+il7QlXJngoIbAb4FJMRqpPWdC0JAAgtzNlKowgU/OHt4iLh0H3AjaNp/0YWoOQlhY/lBJ8Sgsf4BGx0RmAmH7f91m0Cj8/8FqylFhG2Jn6Jw5/f43ohAqGubczJBguZFzRpfoGVpHXfDIcsGEGLxPfgQth+601ur+RyBDxt8EDurswKw68zpcTYs+fHFjH3a5I0tJMPk1X0d4u21WnxCIptUiUTD5wn7rcP54Kgqa9Izf8MuJjxj/YA+l6v0mdlcZAGLCNG0Ou0OHVinZaYU/So9Y+ir4toNg5Ff5k4V6fAIuggMuApSzdHpNQNidy0fX0wbhgU//+lo0IFJYgBfpUfLzNjgh3E/aKxM7vrtqZnX8s12tHNyzYT852hRPGfpPRUyf4sbAFqVbQGARNO88+FCjuFCmWZxxaBHC/CVUJKLp9QIB+Jx/7klH+cUMuIBFZ8hnuaejBXZEsZrOeGyTvlSyaoF5l6eev6sLC9en4/yHqkoiuIVQ783tWbBp0dZz378zR4/XbOaZvM/jnU7yvTZF+jTVVnB0dXYSmYrHHHNl5uOXTFZTVBmRLW4fDYhlGkXVSbLfxWntEH7+zP0AupzQ+6KuoZKxOnPm3fPaRTsA/q4+7MtCiGSyvbK5EZOSAanBD4rjmufgecGqtJ/ep5sAPIffqWgVzMMdMeSHpNOodX6pSorH9yeKB3qXCCx8/CpOP+/JFoaYUiW5eurZRMKcZJmziLV/pVMsirFz3Cc2yWSYCweTE+jU+SpHjcvEbvijwZg6Lu/EZsBcucgzOI7CIZlW9SrMyb6R7NIjE1fivJqmA8za+KHwqHJqBnrJfDrtVa8ipBRYfBVIZxH+y8slTKMwVyUwfScq/vJKv+wn0vjjvUQl/Gke7mlWj4uaytcUPJgMTHuySDpS6l0Z6M99iG9b+iNNB5TvooG0WGfma4DOdpePsDK37sfJLyKXFyT/834QLHhIBshR0WgGuwv43Js7j2t9IF49vPPxFLWugX0gTCq78ROaw0O0Diju+wXWscfzXwJxMZb5OVeYAQm6C2GP62ra47JovrWE7/anzMpQy2w530s0Jjz6vtOqeHkiPrX/PA4W831/tBhxDwmApR0dpJfdv8nymxwCodUmqL+fSwbazJcIyVR6NI7tHC5jNie9v25EqdiWVUnJRYqdlnQORDjOKJcKBMU+nw4WDIIuyZpes+bDsKe1dU5JnRbyLjuSEOvJa95OunBwcCE+32jQ5uM8riBQn/Czay+qsDpU02MnAM1BUKkFqZFE7qRQlLRq3/hSCMOpoL4fYvw/+o2gbZqeNx0K8hNIaNRSqbJbE9SvL7zk0lutbOrT8hAJPthnllsd31IcWIT3OifUzdid/jc+8atYIoPyr5+y+5N+nA92nFHV/CeJlmIgUnQm5QXoH7+LPleRh5I1nLaWnk5QjGhBk8q33oiBvh9LNhLiRY4Nz8NUjKRYZ7qtuHHxMYYy2mK+D5WbZpjOnVCUmNVjy5w+tItS/AApClUTcOhwFaMGmIVCLdav8Hf+SYVlYrRqf+0nvCgpq/7ZyB9R2CGYMKX5DLnlSXirOwUwi5dWHuFFjJyTiBnqyGsvO+fbf9gtY4HsujkEfR7jR7HrDOEo8iaIny7WR6nu/jBxQllF/+2uCx304+Bf3RSyU8Cpk9o9izwS5CIRyo3/Ps5SS9ZvX7q+tIjWs/nhem973Lg+jHO62dzZFOh4ltNFisVYvgnr3OlEG8QRlZ3vGg01A1BkgaZP8kO04rax3qNzqCzYO2B/EPhKazn7uyZMc3s1DxfTUg8LwZ2S0nA2Jxpeu4GC2ao5CsC7u4cByXdklIFYGWbA7XFj4eYBlG6bs7BBA1z3UitaKxBXFMArzvC5erL2ShLiVnlwUOClOjiV/83OIzmEsMii22YArjmmxXOPnFgMOBLvy+9wkEWsAJicfLH/ltFY5DUbl0Bp671qugrKwu+QxFR+uxqhQqDJevbTyaO8l2CNHPq5sr2qRYUS1XrwtlDryKDFpAdCiZNr6/xM9szbOlOVucHV/emchsuTUtQO0XczSeocUx4zV08y5BQlmrKpkACZ0k5r5Zc/QlFwSBTc2Ccl9COrn0Te1bCmL2M3RLiUbxMIlU4J6xF/R3gMwuSM7+DbF3T4pCq5sF4v1qoFkDULTPO7JQcWS6hAEa50rZrO2WQZEH37OcFfUocd3SkSFeN6tuv17gtgiXfzwh5+l4ifGA9nc415vWjVVaanVH9SUvb/K+mKpB+Tgn2M+pxH2BUu1yFSo+UaMU5dl1HkomXDgEWOLEs3d8/kBcLLmkNmDXWCxssYmMHuuQxQ3mR8JJ36r9DbJNk4jL1DHRuCVMgqLirI2jP2hhryjF4VSXgzkYG1cf3iGllnYqq511/MqQb96K9zr/hAH2ZPH5BSeujaJS1hS544hkM5sIqNfqzw1osbDiFT6xfAlfKRBR+CSvuLJ2VA0txR79Lmi7sya4Yhi13arfb6xQvRE2aczNjck/bh04AXj6SZylSp0FRMpQp13Q3TBcjRT/EYYMAj+YENVXKVAVtcyj7tugj3gCZ10UOM2DAfBrtgAODE1qTVADPxUH5dtYmjppNxYWhezx+tS8upJBinwx1U64js10RiK42zrE2FNlbwpW382nGJbo8STntcx2t+LgVHMjCcKF7AL69KUZi8NpzN/iNUarZa/t02oPz7oHO1BgN6yfw5YMSFqRprPr+eVLcFPlIG0D1jzbltoBT1YviiYJ+5uISMHhLha2YQK/6NzE6Z1RC0CC1jGXZY3omCIiQ4aeKnKI+x8zA5tagqczGSTtcPFam3LsFeJ4cxzf4Kh45HlRh8wcLoFVdq2BccVZGr3qv9rihxhbAXWxArQrQX2V5JaQZjlB2n7FqOWH7pOlVfNM5WJ9Knx7wQo5BjESpq8IrBLvmL/9JmEOGvDtkvPR1LV0DloZeoQbu8oX/OVacdMkjV5tbgg+emrnam063KB5W2+j5TtvNn+PyWtRy2oq4KN9ixXUD5X1buGbahmcM/lp14YcYYRgFqCvJywWeMFfhfQvq0PhuK+DkqBHH3FAhTciRJPPTSQcwJtI4ijwvYGpfivT1K9KSXIOnC2Fbol/PP/bgMkhCaTEReZALPMYbEPqAk1pz9RFpeFVZwGsV0wHWoQjr9GvBVcu1VlrGuP9Nt+CmyHn9FCrYQqmwzscBMzRCgcZtG4wKz2YK/zxWHhvno5bmWBV6AJGrelhzUA7XElxltULe+Q0ZZWxLzIHbIkL3AldM547TZBoiSKB5ZlpmyO552RCpzt+jet8Zat6qH+Bxa5ScHR+ZUy6LGC3F/W6yb395NdQcxU7IDNSyPksTmAisrGzdO2gxpAKs3fxzF1e9kJqtFdtlrZZQEuMSWL03kFmsWgRRBz9kbU+8MasIMrNR2LOXr+bT0Al7mL/nvYA5KYr1NJHPWAKcsqerAs3ELBHyujLF6isM1DKFTPYbQoIraywE7B7DrtqJQYrwrRWHnv/PsEkfCjZv70UHsLF8ZoUfwapUCx+fB6p0UR3LVHjopzIe83beJEL/6bKFPFhMnQ3giOsfrgQimv7FKJGS4qWgybq207OHNbbqcXOp74NJTGrMmnJFh3DF7PiEzCakZFsD2Haw/P8oueru3GwRiyN0qhWD0ZfrvS/2fIvDeJvGFy+qlQp0AofstslQmh0ONcvVyerR0WTB4TiCxEx5XwdqSDKh8+cXrdKFYNUK0canfmDtme7lwLc9amDpb8wSaK7FM9SI42FsY7OTZzJh9lIiJkLr0RJrpEUpeZuzdbMs2WVu7uQxDCr5Ow6sBDRRrLaQ/bH3T9vwCyEiHTKfISYGKrEI9kdRlfADWpjwOhk8f4Oltb03y92YKDKDqGpYCr9EmAULNEfv2RmbJGZun5hM3vrWERY4W0qmaZ6Z6QIelQCyoR6u0xRUTGZPdyOCJBiR6vvngVUqLDvnODkNdkgX3RnRLJyAM00OZMNJ06cr3bFWlIPkTX9Plg0Q+RkjjHlnsgO0JDlGPBjmAs2ACQKQPBCwL8SNr4+jOQuOn9XM65YE23XRCLvzecMS7ATIirsqr5FZbUxGRdegEcOUPRWScAQqLLQY6w4wJLQF/Nnvdzos+xqzvOcwPACu1H2IkSLVL5+1U3tjN/jHSIbkbAv589YOPfY6VZoJMUmIlL4OALPqq2XQge+QoWEd9X/pd8H/JaB30mdXLQqQeEfGI55E63B3HyiSsWbif198oj/LAq8Ebr45WHbCqUKKNEarqYkjq4MeIEdkHenP1VB1tvqmv5+c7UkNiDgNagX1Pt/N4memsL5vggSpWNhPyOjrfPkMC5DiNDST3GU79gxVOnpv+R7Pep/BrbQFXvKztLxoKiQZci+oEigsFWiQSValMPjRX7fonwjhxH8MEagQfcTgjIBdFrz3Se94G2IYbQOD/9tTUy9GI8DZBkn0z6MowUf+4DGk2Jyf1tOcnMshnX0wu+hjDalg8NbKsewBBFa2GQ++jqSg+0+hZIPZ++uXLCW2q2E+1fN345T+ULUT8QUkfhc0FZWtVs/uWbhNXajejdFy9ZIw1lqjlGWvqKomEluuptyn6dcs/SqnAWR/p78S4cbqvcEXO2ZsQ0keoGuFtZ2C6RnkUibP2En8KgmU7YdGVOkzIICwMWZKQ50jV7CYqgAdfsrNfYPMzqinNpsRZresFRfP4NL9GVQQ8iPqqzR5zHYh73C3rFSKPHYJqrUO4DjEISY8XWFLL+ftqhZazke/6QTnrXEywdDqJciJ4O0rsLfJ1qqghVeyzCEKMLcqriZkj3dgaI4kGrZ5ZjsezTK6axEpCGriXpg83QbRaXWBwLcmTl5M4Pec4ddMmaMaDZ2PGJtS44CaZtrnW9feB6aVgN8U+cmCeIwMR8qui3mh1zM5LuqDOo6tQhx8/XJ4GTmO9YUDGCDhTA2wxoUxj0G5v7AhbTscHYoaEozF8g5zv3j8I35XZH+LaQXeTsuLyY3b/NCArmplq3vReWd6FG+HiZ/9bKiV2QZth4VOzGkTWSHhfyb1T5MUuS4JUn+1yrkS1qhhku4MUXzlsHXIt5hyZHbhvDoUfdJyUz/EkqYByUHOTuwvq2j/e9gdmqZqnNUMNPaXJVAaPx1xbOCZDlxPc7XxgiyYkAxTe+llBsj8bGDsN0mlJNrjsZo46lhJjN2kNe8BK98NhvOAKVsoMkNlYNE/CeKkszUL+cYfTflCZg3Fn8Yxun6yZyelGqRs+j235p2n4XPvUw7uN2+0/x4LpClt+w9ko+b+NhbP6XbxiSHLyOhO51xZOL7C9YlTpJ9Kns2XER3LvmqvVoA9GcEyM9sIsTK2xtzb2KoBgib5oJSX6JMvx+vS9M4D/Ik0BPPdvDJsJm4ZkNni4/sF6Ocbcou5tvPIyC0N6FhAi3WpCgynD0NBsZL7LP7TH5orbc3pr959+hj1Yvn1iphmpESqhS9jjCIKcybSh32TizBjkRmeh010uf6Fn1iA2ZRdkiE4+xDRh4O0RveJmp2b0l96yNLK9SLR/PlYTxDGjzkgpL7OEUkda6UNXNdRSaHFdyYhrPWjmzmQfDmovDGL4WSpOSA097NgCg2+TeSiqQY51cV0Cicn6vqh72DniXh26LcefjWImO7CkTaKkayvJhF3gKF9kneTcnBLft7eAE/+1Zs0et7mstEUZ7z5hSC2Q1x7PKMKHiUI+NRIyi19Z7vVws58xtYXrK8nMaXVXiKaODNGbBuiOKwf5QAcM58mX7K1gwz2XJnySTvP0+gxyUqrDb7zCNuAsf/SauoLzPnYaxgRiOTjeHYpQmooYNlQJpj5Z/hqjosEmfnaMlaGGn97c0mFPAiO0HZO14JcBF0WHdj6kUvYfw3QzpwVhdRBcIQM5KD393Z5J0Ls1/ghwQljehvrGAoiDM2dSJjgR1/3nfkh6mhs6VbjBtlrqVpLbnE+eoUvLimchQqdTNX6BuKMtBFj3RIhEWyQ7a9OPHc+zqsEGcGBO9Ir+qgCe4Qu1bK0s3E8YHgkw7rMRJxSbwNOi6DnLHnQSsIB39yqpXmigAHwGPBC+rkqHS2I2kv+WgOt3DDfjEH2ZDx4dRpGWkA6O/Dr/pUiTZ+eKCztwhac2CaIAn5qOl3QJr2nsln+DGjbKWZsJDcJF50xrIyclWP4YgkkhAz9/IipdnSr8F1zxgNnu9Aq7Br4phaMt3gsE2BvM7xnXXvHn6e0HRXyr3GJ0BPxqcXnoM1cJSyG4rKb6VTPjKoFSX/DuEiNydpsu5rRLhkojFsFZ3C2VPawzbGWqYx8a4ycaysDKWP7+O+JI2rkaliMkwiArIUwhNf28nETR8NXrzleKE38DsO9q65dW7is71PPEsGmpRo7OEu1xeZMSDlinn7PVhimZR662oUb201E0mODL4VJXDNYt4KijzSCGpbooqjVsBuE+BKitqxJ1EnCZzawoilQq1Y4A5VrEDF8QMAODNEDtG6VESKtqMUeSaXVuXqwf2LO/w8MzihqDigTzXGUqYP9a3sO+0WJOFxcxwQ3fCzHbzdV7dCtB/N/c7oivMOyMvjD2wX6kp2gwxLGDmb8h7HQu9hstXFrAswJ6NLhVLA2gzSVPA9B6riRV8HvL45pWLM7RTWGnqf6im27swHXjscqrdotgYo5t7szbjU6903txTHAqvFhdNUtd5pBO1JZi3P/AZqvuvzkWb6/1dn/szK5rwPXGRUkYJPnvSTpydZykUJA5qA6PP4NwbfoWqoN/UsMSoHyCf5yK1P/hcWI4fuR5+WoL3Ns6GAEiXUUOd3Zd2HmdgxQvVkx4iE/kDqt86tyYp1DArdIozF9V2RuSxAkG+POCdQWUMA89fJYMi8jfWuYBdTOjgeNa4VYWflbAowJ16myqSXab4fhcdly4HEserj44L0MVvb2DMuVUhrK3UD6WgTgHWczBf4OKFo0PkC1QGbyX2SACJMOzCe7LSoaxlDTwfobVX9kdG5tt2WRG1/wKd6io3iNfo86LIu9iQfgDyqxYpbrmBhAfgVMbWY2JjGDl8by6V6ZsWq7L8ozquK20l4q8c4m8p/bs5eeB+ZIB7eMBn6c7brwWkV4Zip2VGxZeO9X2Jv8ag1KY5bFWAypx17dNa2+/a8HJ/9pVikMvzI1epNvEeW2fjAENOqsjFDLb+IlddFU3cQsH7D5xzCI1R3ApPqB/cr1OO5O+YR8ytd032V2tG7iIpujfkyUjDh5bzIGcMPzXuioNJ3gPOG6noEWVl82hIY523hVFGtI9OpfF9B68XttEnuYEL4edo99/Fb/ZTjs47Fz+HYX5z0oCOqmNqmmQujAhD9aPnGvkQI/iyH1pJtedQO226Z6+AVM9Ql9L21EhCmOLA9Z2BHvY/Q1OGAzNqTpdHYdWPMa4RuJpNILfYKTdpX+n+uzuphXupucZuxbH/4w5ew/RsBaVmK/R8tWRe7lpXWGods7RvO5vxU0m8EIETVNQA3bvVpVxjl9X3JH9vrjD2oO72AKhSRCAeePjBl43bMUSoPeaaaPFLsIpHgkQmgOeiU2rAs7A+shUkLjbTlOZlfkbylKB+a2+nG8akKycqhw73osAZQmbCbzonc+m4mfdIpaUwQl8QxCPtQvFXNDPtQIe7KPZojLouGUGfWUX7O9l3/vL8GbXpcquPa3BwegbiEJGpoAXwUl640aKySOY/aFN9Ewu1/Zwb8xExfVIXHY5ZC5WSiU9SlEy15qkKhXeYaZZC6/qGK3kC369DzJEnimyfvVJsOfMajkkR4d5XjLC8nq4C8WxIiNiTLMhmdeExUxWlrGrwbXaSU5UR8CT1M0EO6UJW8kxOiDWlxQG0lYx54LzwWieVhnCzeseaSFXCaxq/j8PVMFSFC9BFybIbojenYf/utF2+m2W3YgoZTGFD7GOwqi3cIQc9WziSWPsRooi+rXd3PjzV5hTzp8t30I4iWRbtcL6pqwxpnmaydqUd4tWpCmMGL01Meg9w3HKhqued8fLpkGBLwVnpsy5VPjO7IuyrSUr+lA/MaBYOqWnGSKl1uEMRvajZh053SeDCs/duSEaoaKSxNSZIUi5dulztaW+r62KcwjlIJYdfnZBJGEOxZK5Jxmm2DjlTKeR8vmbsEN231n7N92FZoHwM8pcyNdWQZRuaoaSiWOasmJLURasEJYX+3gAM6anq1DAqb/aojlHrODi9lT/kg1w6yjv6gaLBKn1X9Pc75OvWRUF44uC+MUOCHWc3Pub+6+dBm4CGVQHYU6EotMWDyUq5rigqtZe8svKiLnZ0wI1fy4rHhThtC8WDNpwiaZhFzjAd/xb+bCCV+JUZR/K0cE9LAT+g0Gq64o13R9HG2K/FWSOH7BdKa2XDoEOd5Q+haafOVFGQtvyVYuHSPI66TMalDpFTY1EexkCyRbEAogN2y7+Dv6u8K64NR8zc3bRc3ANnPaoMWRhnehMy7Z0bY8830FSiIY8GvWSxww3TM98RQFsVdjo3vq30+u/1nWBD9HtmGzpJhUOC0jNmv5zvhVjoWWg+XCGYGGdsIgt7LAQVtSI9DCkSJDTYYs+EUBzgL1OHgey3puLBN2henJBlWnZ3Ms2fZxTrVMJhBhtyX5Mtyszcm8LQv5qBFsOXVYlE8/WKn18iBsE/SN8WEkBzMiMf082Cmj+MxtIRIHVdB4pruuwVGVLwmQSPEKSCSWf84PJaHsQn3jEIMgCAQlgxoiqULIvkXRGhsOywuun3YGLZfApxwkwPfUJ/3MUisEPrLCVpbvrUtWEXywRI+tL2/J/LxOKvNIOlsDOxNstrd1qOI67cDcyDguga8wW2KFZOX9BSOsE4AvcsbCn7uS3rVS5UR3F5ndFCzn1U2E2lLB9hlgbmXQrS/WioabxelfrCtJ4xUrSbHYU9VPd0hATUfiA5RKpc67a5NDvvK9XQRB9xLpdQN6+DCpZi4VFunogQqKT4+cGSAhV76ik6fAncL5Xd/rHNEfJlCybD4+8yA7kNmiz+IuJHwqV5m7vRUReW9YPgzqzsR5H9yWvQWoWb3I63PhSJrl64hsT273BUNMz7lzXFT7sD1ug4R4fUYaHKpVXeCCM824xEKFEQlAaiCofhgDb2eXsBzRdIVjTWBCNSJWWfWz4YdL9TSueP+8k5YsG12o6hoqF5eFinPpfHpa8WC/FbsYwPyzliMCbctF00ZxQMpc3rvAnd1lrXnU+c2YrIMupcdfi4uLSODitZhpLHvbCmDrlNRCQKWM8/1D52H5yd+S82mW8sNOdnxUXKsIUTf8xtXPp402TFD3971CXnxTxJ4eKf136kScmxOMbjZKch4wQeLJIeDr5Z/CTEzy1WUMss+Y1kJvuU3d6xNxy+ucEdQnCOjdAFKlEI2U31T3UGuvx8wbyQ0jNMUA901lRObAEIkQBvsL19VO4MCvHGkwie5BxcObwL60I7chUJlhxuOGcpx26r8kWzikQmnmHQBrfe4evptWMv+2Gibh/fShuOLUhDQcBmx8tX8Gwhz4aAOh6YlND+GBmkO0zOxB8JhB1v3rbfG8Na7SZukmWEwEG49T4OFTy7w43hfc0KqUcr+aHrq14o44WoINtgPNrVDSxxsRzRZOMrsk4mtYZfHSa4qqtTExUvkhKah1i0VjVFzfTZjSLN43YuixkHzNs7U8eHsOCAiN3G8L0I+B2MKuVbftr63ON8HCSfVKb5VWxJBcxgr9SO8l6VzT68vOiNq1jVunoIKwDozqdxaHol5+c1y3nWStKjatiN5NWAmG5KU3qbvLckMWQvCeLoe6l4cTDr1YoHnNVB2Gud/hlQbRWdqIRce8OVn7+lDJcd7YSPY96evTdcADRvTBns/OI7S8uGx8+STketl82DUiAdwhdYgLrtnjTozLUuxCAOopzf2vBqimjR1ug0abAkPS3JeSdUIGotUTML+nEHHpr9wEzrX4nip61PL0ZfpLhvHdP7TYbHwyDk+rPDdSm6bxxILNEAy3YjC++MssrRS+kFaDfa6soIuVzVQz2GbRUl6SDlv+xZLOlOyWB9zyalCSVsT4HDSw5a8cl9Tigabp59bqhvy75gmY2JxheU7JTyPBSw3Maga4ObrnI+bnG/qhds1b3b3benfVCwgieWuPlY3yF54oy7lglFC1i3y81kHTNCUepcy+LBUR7ISg8eSwhzPdQwybpvtLI2aTGMDJicNqHYQJrm+Sj120La4OPZitao5AmaKDULMq1HBP9SOTAefnDuNS0cNkQkS8BHKv8WTcLLRxk2rraHFfcbS4T7xdEeLe3m0SUkPDOuPXh6S1j/YbBbS2Xr89WcxS2PqhOLQAUo7iElxCc2rQFpYnHLV0iC/RYBQl6ttGeglzVJZyeoQrnArMoQ08cbLf77JQ3uM0+XwnQVucUf8cup3mp8ghxrWcSbhb4GfwoZetcoRIP2Tk/ribxrE/Un5Li3Uk06TAXyyewYE2A8VoMx+tKPABnhf781IM2YlN/0IfwNhGqTn34Zu9KEBegL0C0nquboTb8O375uorRt5HEgV2Dmui4NFpkjFEf+iYXbRymlFf/ZUyNkMAx38g+oWMFFuCJ4hXO+VeC0C3CEWNj42bmbz8+JcaWaeH4uptBZuipfL31MBJqs5+QfwfN836jUCUJeMnJOMOL1fkpZHGkgNjNuR6K5yvxeKe9tQqpU3KZDlbGr4PyP9vRkuNPbjhR8SqcxpyoS9VegcPD6JKYRiKfFqUtFjy+J2nhPH7s2IaeKhBX6TkM+VXcvHF43D7JZW1zLRsM4HxDNlumvLAg+B6de2oFxJe706m7SR6fosHvtxdKg8PPNSKi2FaFyta3j9WeaWXKaj/lVpRN+86VQxDwGyzHD16F3H+BNymbse9VMOUKHvI3jJDKfDD/MQa7i5vnL8+YEcuQ10uzabvENWE/YYfnMvXkXWTWR1amnVJ81HK0+ebxOdTUk8urODFCg9yZz8/oC1jbN1AgMmuv83kjqe4qVwg7nrzAMS290Z7kgj7eLQrBkXXk9u+OizXuv/X45EIiAInM6oW2vzQQLAkcK7ZYy5Mg2zwlESjBwfosZaBQcCXhTyMO8MNqFS5WX7gBMyJb76sfjQVI0/GBSA2M5FyZW4kCP3+/dEV4kXOVSI8qmuwMst59PDOB3MfrpCwWkxFc2fYLBfKMPvLHX7sAR/AVxW/I946jFacz3uaUVxBV2IcHRaR5OTFeF6Rdh03glS5yMTtS2M9U5qmjJ/Bej0zqPR0a4KFJxehE701iVwxQK3wamVFMHR7iHhX27P3qvoikt8mLbPS8cNb4lffvLdd/ISPq62CZ68MiZf85vBNb/DmWowoMvr/PITjVehX40XtDXKq5E19Za5ig+ONa5JY2yZLeMcFCmeZsyYz0jbS94Za2jWk9moSJSWCuPkEZE3LZR9dNm5LH6gkFELDQDBjzfnXbqPGtf0oS2VJ+3qKzuLH/XH2FLP/K89aH1TWiZ0Lj9BbUE7PFiSHkA4loxhvDuTU3xyAnFjXEzFTHj89T2z7UYLm7RbA3dtW1VH8Rb67XU3MT6wPpepH6LujtF1UhtVDyIoVq/rT+3/sRwz6heCQJSQxvQ6NlMEgS1XYV04tRvEiKaVyFPlZKwtLD3aAUF6hdfN92hteqRuxalKiHSHU3AcklOaTikTxmdxxKF3Fyy/TMuZ5mrNdAsz9j9xgRCySijGyNtzWJckWtJ4lC22/hJHDkRjxXLUwjL2LB7+lG//EnaW1EqkI4DOPlW31ek298QO9jDZxsXOpNk8/3Au3mB2mlyzCi9YVvKwoXVTbU2RrLajbi8YXejaFc0yaiHwFRj+VFWm6EtL++HYftPDG+XDhjiUUuMH74+kd5+gr77ji+cMipXuj2jUlYHNmUabYBzGrqtvsCJCjUBMPqhzg0XYPs218gcxkSQI6ZxYipAJPDImk2l/1lB5f4YcTTkXwBncBWhX3d7Un+4uCPdUGS+a3NCv8XA6hsXfBqkShFSPDbZQqv+fyDHxNnYb1S5oR/C0hKFRkkAi3u520wvg34qHHGr3mvlkswStsjSd9qeVh8HMk0rXx4V2vHlOMekeGvzsJgUfrZTOal1Ky5X24bZLxPkbwhSGDKPRInwWLhCu6yTqeA+v6kTnDegUNBRyh/qahZIWr8McU7vu4cAO/Mwyvu/ZExSz27czTz3kLdvxHf2Ay5TZQym0Cb/qhk2YyUmocZSVb+LTh+L0Dfu+DVigD8G21eGAwUNBuqXwIDkmY300gaPvkFa4VmRGoljas9bXfbKK/JX1XQgbSLFc5eurKD37+dHOT51qnmuEQlP4Ffs9CS3riw/rOPQ0TlHt0uLrp4pcvQd3vc+xT23LyWQa4zeg8l7fEmCc90peSB9VqjWSLE+/+j+OPPoxVRbVFheXFT7LIDkD+52FsJXpvVm8dM0museWkf0Goz794h7kwSzoSs2+kzkjdhkBKJEd7iIkbt/FTra/W6GRl8knruwFBcV/9vMbCfNntnoHvE4m6JSKdtYz9qkbOeQ7BaBbCae04KER+uNKNWuuG44a5e/kftwgiG8a7J8fSzm7OTdZRuFJXzSKD1N85+0x7jAtJsp5cMtIQh/CY0Sdj14AASJ/TbSxFIPtPYvFo4wbiE26Qex6AjdhT53m82oQW860+CiO/KCan0sYtIY9bTsP5Jhoyp1XJ6wBctQ9LoQo+xS/V+2TAEDZ0MUuWcZS1Rj8JuwnzxM728/S/5As7yLqZ2QxNeYD0/gooWBCwUks/NedjpYQNW0hHBzYxPPPrEaIZjU9HFGlqhryZEZaI6BM8yOiCdTU6wlRmYcH/lO8W2HrW+macl8u7+rIsMZzkGVT245yltfxtd6wNmUVT1vdbTBtuJ0xUYJOvTUmNheaEx8/vVJ2rE8XikpzP42ufY5DpVzjVv7RYzLvYKTA7vX+QLM85dKcfaXW5mBsZ91xMQWIAFqZRUh6igUePLcAqTLY82rhFkIVqi6nQna49aMgk7iAWKvzAO6Xg1YGTVZw2iqGCZCFD5Gibkvb0oGNoY5XS21Ah1PHRs5tL+kHIjsPHfGqzsWXxCjEW/xl8iYuNtuBN1vv/BcckqtNjbk1iPfBTS3nzE/Wf6tZztx2ZaRZ9laEOBmpHLkFtm67JA963pN0ktilcKBgFm4MbaXEB80oXBd++khpH+dfZDvbCKeP2NupP1GgpjT0EuOulGYr1Gj/zpL6Fij1FF6dEH70wG98nhFLK7xYmK+oOIuVsNuIf2dU2Nm2X1aDzOF9qwITOMYlCZpv7mOVOQeKpSkZYIA3SJM/t8SDB36buhQccE2zL2rLMyi2p7BFJVGnfIPeVLLzhwP19BDNpUw70zvQs8qlGGYcrugGiF5+ELTRnaMf6QWIMuT37qGv7rLMRbkbrV6TEweUNNuz8CDPnjxVMHNRw2TIzX2oaFc9vdkVPWPa+azr1708YBsF0Q2FDy9L+IUV5XJ+GLSyRuL/g9I1gkSQI8oSPvvdzDxE8xJNHqoM74Vau0Fic0O5BxYEoi1TigIMowzAOatPmd4kha92mIAc5syvZMKXnPpQtV+MtECkzciQjmG2BNHqNG+Gse13diWjYUNHMetnEbl4D4ujDWOmsAkcY37EdKcz0mrLxi05NBmO6ApUbE/iRv9DzPOi3Th8xMtxesEnMUYTgMQoexyF0y5wVlwsNHMoK7EScWhFAqjDXLnxTBNwFDlw1PAjLOk8HH5OyQo9y+ew3hzX6399+zgEzatw7NEFtdUEe8KncnUS9g5xwbcjWXywX8dBMXmL6P4uipq+wXRaxRJtXZKHytJhncKSMu+6kUqQ3CD3A54x/lIsd+cdWL20zFALnDh6pxh+dMlxtZs9JgrG0Oa+f/AYdLbi9+9C1aRZWQuejWVodtOFIVCBenNiw6+UgW50aiqG3w00Mbk5vZqp+KQ2eHQnnmRv4oFCQg6ibktJr637WMgBtOVL5IudDTcYurng0GAPgDNThtNccgCjmFl4gyGwOSg0CRgvMzSL/IWBqAHT7UxX47Rf72n55/baTlmMJrkVGCfU0rZ4jrT58P96CWfYZTWCQkL+aC1GOFx0rZSo2sLo8W6cg9JflIGm1hyUhE6P7VqcCT89lnalmKoF5P/y4LLeCIJLwXswAdaVOUKKlB1hOnqe4mZpgIA7ln1irGVNFLD4wM4J72YruuVXQpzNY5ArzRkyDrfzDckbVRlZ5y7W5FNhCzR7DOdTF3ijOrVxwVTaqTUx16cSphMN2sRurWUmgPXyFR2r6n+LAxQG7olz3zR/Q7xQAfCCsAphKKVoLXSlrsKlm4RFzP3OxVi+G5Sww/rFSZo5eEHUOc6u8fF7jVMGvDghiqqaugodtLG5QR+yy5leAoU4QAckyNSVRL1+MVBa6zhE02VAwByK//48wM9iYoP1e7djJPC/MY3OJGCjW2t/FxcJ+8tQoFyeRPXBFRNbpIum6FvD7gVTYibUTfVS+lZA2yEfghs6Kzq6uTGbU1hNBzyCGL+9dBcFCgYOdy/HuYW2IVUgHvgnr9qbTO13qNNNBiPro/d/zhcoOm1Flbkim35zRYSQZyFUX6ZZaKgpkWa+rCy4m6kpePk8IuU6Jqxa3tyH0sfY55RobCz1eX288GXoKry9JZKgn7rPBNW3K185r+i/4MzHFOrOws4rHJbQUsYheCC35UOuV7hz3nhLCtnaMzEIXxgkCdsuLGWiykZEsH0iov7dNuz0BOjCfAgnY5yThaPnGlLsCUM6Xtfb7kaxxWHlAfdkYC/APucn6yy7DlcHFTOubRtBeYLlEwy4rMHIJWdeoPe8CsrKl/PgbfK8w7l1nwKhyVCx4ut8Llskh/7hD7Ng7GKLVvg9seX2TlwfslR1s5+Gki6vvSycKa0r8BjiFWRCMspTJNt07qG3rEK0bwV5kvx1hUw5ywlJhxoJMCpktuV+e5Z1ixpFQ+2ZMv2OBncdwmtz5rc8HuYb5vP1wjr4IRdjiOqOEqVzxd2XsWB08LAuZ4tzxPXzh8ZzRw7tnCLDc62yhFue+WykUQdilhSMB78m3+1vqAcCaqfwQU97LeLrRH6u7dZvMBbFPIo4gYGCtI97u7vOdKmwwsllFr9/jTtTypc4+/t6MgOLiuBgfLchTj3duYliZHoIdtf/W2LWHJcy2VLbZJ7hWnvrzgF+oD2oYxVsdn1kfquCHzd2zsPBLUFROblGDKyDE6HM5S02l1Ryi/WQQ0q286bBA3imQgXChMqI2oTYOeijz4FCL0S7xjIfAzL6UZug+Eir8I+PezYOdRYQvIBfWlvgcuyF+mEzcp5nl3iZNUkk3W7flvCmJROAT+c+BQWLVJk3AHtcoXbGPL+gmxWJNcqvba2KQ9T8Y4BXA+a2pUYXNAFg8AQTq3HNrJd2SHYJSa6i/McZtAlsboy1ELCyALL8aJ8DlFYGmt8/xhLjgl4QP+i70DMWvgi4PIxbYME8t3ekX5eUNjTTIP++GFedXlj6NSZB5zuqIw8jdOgQlQELNibAOfd4ErSpSXR9bM1EW9w7VDG07N6vCjT1+YzBpk+m2kx3Ab6w+2ym4WdJ5uUfDkr32lcTxWNi2YCGatqBJ+rWcJHlNt6Nl8QnNJgAtDomlEzQjeHvQriChXnLSCFKMmn3w9lZflh0zv3yMd+yXqpXr0bY5/miv3QWM0dhv/UIrWHnBo7js5JTGoR3891ktbvtc1xYt1Wtj0povbKz3j8wXgo9pbsDjWxHgsulh0wfaYlZ/iPhsZ+X0m/RDTY7bxaIIWTPsEuXoN0gnwLBTOp/NlGzlPgKdfrBLJNKC6+7Jx/okKCfu4ErCaYuzDfg6mktU3YameLO3b0QrE53M/Mb8itl/Y3rDWhD6sAeFNhyiNDfkvxAhwqAzRSMoZOfsF7neeORRqD7XRvAv0cq0FwOHqP5XnAHBXeojBOj7ae8aFP6MTZEe3fsJ5MzeP8Fx2vYvYU8GXPdi1Z+U6OJvQwbCcp5uNGF5kHrQrgRcGj37xFL7fIhrTNx3uKsWRNMQepry04Qd/P1w8/NhEcwXEdpnnHF4K9BgKhWHAkZXmNUzwbwxRB6iKtMsHPUR+3ewWYDfcK37z04FsIi87gTopvAWgmXqpkKwv5LfRNtKbQD8z9w19pN98iwdFoXtbhwX1MdDE7FKbIgreodZr4sGHBRSXaELZaNT3lnBZUPjoZi0P+kG/NH2f3IjxJaTjxoyfLS46dSid9/GkJ9zZqxjmoXp+A3+1yJ/EyUcH2BSc2zzZNRiVKLLgpUM7ujoNLeYApTLo6X+hrhgBs+pLvUx3K95pCOpvTw4yCpIj0EuYXsld2pSft8SzB9CFPMh0T8Za01pimhURjgNcT33F120bLh95X4UA3nVmr6H+CClGNY5FssWoIultzmeVua2uUZR0T+NWkDFYdkM0mFNxIuVqRB3Y2S0LKpHfVXZDzuqreZrSnSxkzVBrGXvmVtkYE4mM/rM2/5C0ZBWvzijKxRX2h7M/2VTkiAGZ/46nI+QDdEJP6fQCMzr3hdPFIsYzUb4KmYrH+iCDVYVBVMpE30Ds089r9SheGw4tc45Wzk+ot/yETcmFdxg5CWZDGy87JNlRv08sFzE9urMdwf5mCvAf2Vo0WdMM4uRp94HA7+e5TEPtuNAed/vpqRhxpPeC62gl0ZBP7ZAIYmviY+/AMn7zH15bOJ6ObAyJADrc0p11OaKgE3Occ0OsXUgcWaACOUvnxI2zxcZYrntr3Vlpd29LjuBhoO9Ww3TT4qlrPQa/+dkILB8JNcbGMNh8DHsng3GTNa6WYlFziXxR9N/Kje0sQouvMds5qsTM4JXl5top76vpDOwjev1WOkrOhmFgscmcbcCsHP/wciIVP1BkTn8K3sMOkYDbDeb7uoS3+an8A8GGMSUJb2XTCblwgiW/MZmpbxrXRulQ/x0/BNvze2V0N8UkCcyDdsmsorWMCze6rhULnlnGyhQOUUfioSM++w/ybVHrYAouj1biVLeBEgnyKalELAAx+alWGMLoNY24K8IUCtOMFi4pc9o7+7NSHg3OncUjXADbOKJ1Ipvkg+3ydrUtG+rlQ3eYbklRQdXpW+3bW7RtAsgLXoXZht+xwt5JfLWSuw9WSccTxj6/7mQws57a6N/L0WvNyDvcW3iJaaxmqz4nfxkV2v/U20JcwKtEjZgFQYwe1vy6q4LrHrYJe4fV/6ysXFp7ifNx5ijQwQTNkFssbwk9PMVHSeuB04qdDxYTAphVYlsmo8OiOOIyva3GtcYP6N7kVxuBFXkCPUs2fa3DjPoGek9EO1t/q1PRafKn0yc5LRyWi4m2CleTr0X3wPL8k2O2ds+rFNd3OK39cY/N/BIOmrpzLZ0qBJQQHe6j2kmD2f3EasbwmnXW9zQMIBxhMSjrCitWUI2HhMnIR6uI8O8aW0R4yM0/e/p695kryOfXrJlvPSCPV0wL+7UIVAMI0yQmMbPKhWKhUeSn8MgJIgFsMaYwhObfAcKi0Gmp7sI82Eq635IstqOKtHBMVwMtAOhPNDlLxTGkLni1cFQ8ftbYWTaD2qBrjSsq8LbMIpAod9SjTReRWhg6eG4V9BOsD9qpvdTRzsjLXZ5WaJgmhQfdbJHWX5H+IZ6zUu5p5f7p9hDYnyaF+aYlI5p3CuNAjm1g1Ui6uwGNHRYRBeTfoI7VjzBhyJ73CgVwjhOHwcr3XGbYyqMCbXwk4pqxRc7FzB4xEt1FoNailwYY8UgYAzRhhpEDkF69B0e6mdaJSemz8SCOIejB1NguRuwLh6dxpW7p2gkLLqOM2H1exN0+JyVbGulJdT/yQQ+5s9fvakJ8hntKXztbBqTTzfKcUuQODgL5ei/I2dxtDZD/WQKp1kn9J/5UXWgQ1dBMt+Lcj4AY36LuwBRBpMWo84TuSNYlptlxghukTXpFZj9xP3ELkGOg32ntY9zsGaKkv8+i9XBnr5FQk83VDT4ogvdwSe1vAvEK218AK5dQCbazgcwrz8QvyHAD3Oc4AnwqHqt3YONaEsrd4C9SWjsIWtJWwJ68D2G/hKMdO8+Tdhra1mqnWz6mjAnNdvV48o65Mpvom/LwBqPrMa3YK6LIcR3mReDbopw53EwAcKwf7ESeaNkEa+CUVXiA1PhtZmAbCZBF6wMKj0sFn/oGVDvgB5Q+CbmBSObJ9AV+Zbv/fuhixFYj6MbINknWYe+l3LXf5PiYzYmE+f1AVUfx4v47u3yzVPt3rfSRZcHv2AGGo7U26p8tQPzVLnj+sIJWDoZECJhbO5go9dPFiZGecHEftcziOndMNB1Jb2c77hvGQqCgxeKb4X+DIw/In9ikEnolYZF5PV4N/zSTLhrqPV2K2bNzg7DLP3HOR2kx1qyfLYcb+fa+0jm3VrgJcAJNLLrTNouD0+utEp7j8CGsg80wQRUYg0tjfl0ZcZiZ9n/gl+6yCFrYzJrtWAEfIcpFQMeILLEFBKhVpITVKjyD+Q8U4SX3Kg2FIl8zzEKsXZFTiM2dCLHL5OyPikTSJscpY/OZrJgo2Zq0Sufd97kSGOqj6Zrbmnn7WqmTyrN64K9e8qa2Ynt01lmrAoUPPmrq1PX32p3Zh1Tr7vMcp/HH8X1AMG+cwW0xfXkD9X01z+Ta6qIyL3GbzeWpSm7BHTM4slmchJZWmearywVnDuQW6e4QESN9hg68LEJgW+Y/xrW/e5hPov8coTPQXsKx3OC0nocUUrPi3RDBuwpnmG9NGBLBPv6Z66bLuzvW6gO43zK3HOCsENENywJJkeWOXwxwDpXJ2S6fwtkWTEmAimhG7rDIENH74+edlVgTFL2zihUiXk485lkEiOg4X25jLsYzqv5pFzmyU0cCIB7I1h1Ed18QPuDzuHQ4PV8PdaXd7BOZv/BaO0h/+UbesaB/Otn9/3QfiEO/ha9STQTxlIJzvg0xjL5bBh3JQqDlL940C6Sxfhtuq2XgSg+Q+c0+iOjvDvDd2+aOrIG9l9PQXwWD5JX2LPVHUycRrOszjJ6UfcK6PB2qZa68s3MRHdt7BXoKzNKIsPfnLLpKpfBwTJ3hq2bYMBreW1yc8Ww0x3JG9sX3XzDxMnVlLGqcRyMrtZvySfq5GQOxWBNk5sQCi51Xeb1bxgyjeSW8/HEZKa9XJmgj/n+CKnCewysIHd/0FRA3g8LfhJlkmMnE4hDi0HggZKWx2iQnPhYpEEJdLSGLUf1Y4gBNetsLtTFMri/ALNRahFZRLEkaesd8FZLowV7VNSiFF3pQo5Hvo1AO8JmMc+luJxcIkfWfvXMJMSaGc64UbuSxICvpELfi0jstIYMnYUnMWesll42nmcokSpYu5H8sqqkZWhVAzvYFHITTdOzHVHpDOGIMCFA6RZFQhpnORrj7cO4W+1bsqkYpSwvwuc77wZNJj8TaKvoemWQLWlNkQpEbVDYWWF5U74xbRbjqadqYgbyFV+9CDSond5WSdgsBk5XlBVEMS2PiF0+hkxD6Ql+J87Rp+Zy8CKgn78DhVFD0hqs+160CUt+r+VBiDapXVW9JvrC+FctIoOyGEq+Jw4qVlxpXS1QlKqC2MLv+gmNbeDxz8174vL8wkqBStmzkJMxsh8CLKEM4xSzDJRfn9R4OYcgCshmzYtO/roGNIq4z8pR52qKA72cMHyYFwV1KvX/UvhK4etRORyy/CtMRIBWsEG85rQYp5BaI7zZGvEsYzQCEb61EbhMuBMHjqKKLjYW8YySCAxLKxJ5gPnJuUGQmIiBk1VvRArk9Vk0xm+2leoX1SjAcv+blCGj+AmU8qTS/LP1ZWNPdKLa6iqxkXkp/G7hYwm7DpQpSeYF7SzXXajwHL+dqATDkwyvYuhocakYhW/bJ4AkIPnEFXlJ0OtUL336afNKFyfxi5bI1PBQ+EE7dkNhjlwKWxZ0vTeN7ThdK9u0s20oLRLCxyC2w4fsrktzRLhfvzc+JMlYQaIP/wgEDXEOZ79itvSZUDPcRQlUDawpqMeTF89II+n8C3wZMwSvaeOnZZMYheq0gcyu2bfCNA6aXc/eDm/HahxfSOTjuiCVnxxQZP4yj4RKqvRGmyhWnEa5Hh+CRJcQt2kfBqXVW+WJDcw1Gr6AVxu/RRlAduQIyk8xQJIKkq5hichNo9nj7KHV07u/nyVmeV6L8LE91QpJ3I1UUjTzK+lB6W7mZ7wcQt0eWcKQ2XeEGvocQOIc+ctOoA/rORcwIhMMGvVCf5jdNJsaSL9mylZBBsoXR/nFMbQM+q2rj2u8WLi/YtBl7Dlvl3xKdUWU2GSOUsffCJZuu6ZMEdKHRcm4GPq5SOCNL0Q5b23/vP1B0NVNB+aPyuOdIhm7P9mTTnrS/YIwV3jZJU0wn08sb+rMKMxETmW38grHmEsVIRFNjK1tysjfG/l7iY4aNto7VeCIQ/xt9mCk9H8Lbx+MwRxZKH4O1psibGgG/B5i3xsJvIyfu5CuExgINWVDwBQJNOEzdhafbyhD5WT2Eos0of3Jd1leJybSibzN+z5DNqEMBpDU//qGLxsHVuTdEd/3/ee4mrO/cKccv4WrDvWoM03BDvhnPPlfqgzOlrnzFV8anXmNBHUUJvI9ZiPuD7mSv2L6OR9a0+TKUyxDEei4Q1MnUYiXZsp9k3FDZFvlulkxXdlweMMTLohzZB5tigqJszdBu7fLbwaIbIWbn5Yj3Ws1yZITWeRbOgJnRqsMWTrQ9FIIKPCJy+RmuyWGjR5Q3KZBcn5jbWbmdNV5MJ2/CXMZTzhvlRwQl22FkOelLOZ/UF2cJoSJRj4Wy6xMk8ira4gqOZozUowWStOQVnD2/IRD15xO/CUIEDM3vQ6EyFRozCbc0ShFRGjQA4fCeH7iIsf+qt5dlmvimqGV+d8wdpqpgPU+a5vRXw/as81y7HIGDVkiV41IQAA";var Qh="data:image/webp;base64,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";var jh="data:image/webp;base64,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";var Me=Object.assign({seed:7,sun:[.1,.3,-1],sunc:[1,.74,.42],zen:[.07,.24,.5],hor:[.95,.6,.36],deep:[.004,.07,.125],shal:[.03,.42,.42],hull:[.93,.93,.9],stripe:[.05,.22,.42],bottom:[.45,.08,.05],canopy:[.95,.93,.86],town:1,dolph:1,roof:1},window.CFG||{}),Ei=i=>"vec3("+i.map(t=>t.toFixed(3)).join(",")+")",Ol=document.getElementById("gl"),cu=document.getElementById("descent"),Xn=Math.min(innerWidth,innerHeight)<600,Bl=matchMedia("(prefers-reduced-motion:reduce)").matches,hu=location.hash==="#test",zl=new Uint8Array(512);{let i=Me.seed*7919+13,t=()=>(i=i*16807%2147483647)/2147483647,e=[...Array(256).keys()];for(let n=255;n>0;n--){let s=t()*(n+1)|0;[e[n],e[s]]=[e[s],e[n]]}for(let n=0;n<512;n++)zl[n]=e[n&255]}var ze=(i,t,e)=>i+(t-i)*e,ai=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e)),t0=(i,t)=>{let e=Math.floor(i),n=Math.floor(t);i-=e,t-=n;let s=a=>a*a*(3-2*a),r=(a,o)=>zl[zl[a&255]+o&255]/127.5-1;return ze(ze(r(e,n),r(e+1,n),s(i)),ze(r(e,n+1),r(e+1,n+1),s(i)),s(t))},tu=(i,t,e)=>{let n=0,s=1,r=0;for(let a=0;a<e;a++)n+=t0(i,t)*s,r+=s,s*=.5,i=i*2.03+7,t=t*2.03+3;return n/r},eu=Me.seed*31+5,pe=()=>(eu=eu*16807%2147483647)/2147483647,ss=new no({canvas:Ol,antialias:!Xn,powerPreference:"high-performance",preserveDrawingBuffer:hu}),$s=1,Ul=0,ro=0;ss.outputColorSpace=gi;var Ve=new xs,Be=new Ne(46,1,.1,2500),Hl=0,e0=new Ns,Wl=i=>{let t=e0.load(i,()=>{Hl++,Bl&&fo()});return t.wrapS=t.wrapT=Xi,t.anisotropy=8,t},n0=Wl(Kh),i0=Wl(Qh),s0=Wl(jh),Ae={t:{value:0},uw:{value:0},cr:{value:1},bz:{value:0},adv:{value:0},rk:{value:n0},fl:{value:i0},wv:{value:s0}},js=`precision highp float;
uniform float t,uw,cr,bz,adv;uniform sampler2D rk,fl,wv;
const vec3 SUN=normalize(${Ei(Me.sun)}),SC=${Ei(Me.sunc)},ZEN=${Ei(Me.zen)},HOR=${Ei(Me.hor)},DEEP=${Ei(Me.deep)},SHAL=${Ei(Me.shal)};
const vec2 COVE=vec2(0.,-160.);
vec3 sky(vec3 d,float cl){float y=max(d.y,0.);float g=pow(max(dot(d,SUN),0.),3.);vec3 h=mix(HOR,vec3(.38,.50,.62),(1.-g)*.80);vec3 c=mix(h,ZEN,1.-exp(-y*3.6));
 if(cl>0.&&d.y>.01){vec2 q=vec2(atan(d.x,-d.z)*1.1,d.y*4.2+d.y*d.y*2.);float n=texture2D(fl,q*vec2(.10,.30)+vec2(t*.0006,.17)).r*.72+texture2D(fl,q*vec2(.27,.8)+.3).r*.28;float m=smoothstep(.52,.80,n)*smoothstep(.03,.14,d.y)*smoothstep(.95,.35,d.y)*.8*cl;c=mix(c,mix(vec3(.46,.45,.55),SC*1.45,clamp(.15+.9*g+(n-.6)*1.2,0.,1.)),m);}
 float s=max(dot(d,SUN),0.);c+=SC*(pow(s,18.)*.38+pow(s,220.)*.9+smoothstep(.9994,.9997,s)*14.);return c;}
vec3 fin(vec3 c){c*=.95;float lm=dot(c,vec3(.3,.59,.11));c=max(mix(vec3(lm),c,1.10),0.);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}
vec3 uwc(vec3 v){return mix(DEEP*2.2,SHAL*1.05,smoothstep(-.55,.45,v.y))+SC*pow(max(dot(v,normalize(SUN+vec3(0.,.8,0.))),0.),5.)*.10;}
vec3 fogit(vec3 c,vec3 p){float d=distance(p,cameraPosition);if(uw>.5){float f=1.-exp(-d*.048);return mix(c*exp(-d*vec3(.08,.020,.018)),uwc(normalize(p-cameraPosition)),f);}
 vec3 v=normalize(p-cameraPosition);return mix(c,sky(normalize(vec3(v.x,.03,v.z)),0.)*vec3(.86,.92,1.),1.-exp(-max(d-60.,0.)*.00082));}
float bed(vec2 p){return mix(26.,4.6+texture2D(fl,p*.021).r*1.6-.8,smoothstep(75.,24.,distance(p,COVE)));}
float caus(vec2 p){return pow(texture2D(wv,p*.12+t*.014).r*texture2D(wv,p*.105-t*.012+.4).g*2.35,4.);}
vec3 floorc(vec2 p){float r=smoothstep(.42,.60,texture2D(fl,p*.034+.2).g+texture2D(fl,p*.11).r*.22);float k=texture2D(rk,p*.13).b;vec3 s=vec3(.86,.78,.60)*(.90+.12*texture2D(fl,p*.5).r);vec3 g=mix(vec3(.10,.15,.10),vec3(.34,.33,.22),k);return mix(s,g,r*.88)*(.62+caus(p)*.75);}
float boatsh(vec2 p,float D){vec2 q=p-vec2(0.,bz)+SUN.xz*.30*D;return 1.-.78*smoothstep(1.25,.75,length(q/vec2(1.5,4.3)));}
`;Ve.add(Object.assign(new he(new vi(2e3,32,20),new Te({side:Ee,depthWrite:!1,uniforms:Ae,vertexShader:"varying vec3 W;void main(){W=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:js+"varying vec3 W;void main(){gl_FragColor=vec4(fin(uw>.5?uwc(normalize(W)):sky(normalize(W),1.)),1.);}"})),{renderOrder:-2,frustumCulled:!1}));var r0="float hgt(vec2 p,float t){return sin(p.x*.32+p.y*.21+t*.9)*.10+sin(p.x*-.23+p.y*.47+t*1.2)*.075+sin(p.x*.9+p.y*-.6+t*1.9)*.028;}",nu=(i,t,e)=>Math.sin(i*.32+t*.21+e*.9)*.1+Math.sin(i*-.23+t*.47+e*1.2)*.075+Math.sin(i*.9+t*-.6+e*1.9)*.028;{let i=Xn?120:200,t=Xn?110:170,e=[],n=[];for(let a=0;a<=t;a++){let o=a===0?0:.35*Math.pow(5200,(a-1)/(t-1));for(let l=0;l<=i;l++){let c=l/i*6.28319;e.push(Math.cos(c)*o,0,Math.sin(c)*o)}}for(let a=0;a<t;a++)for(let o=0;o<i;o++){let l=a*(i+1)+o;n.push(l,l+1,l+i+1,l+1,l+i+2,l+i+1)}let s=new _e;s.setAttribute("position",new Yt(e,3)),s.setIndex(n);let r=new he(s,new Te({side:Ge,uniforms:Ae,vertexShader:`uniform float t,adv;varying vec3 W;${r0}void main(){vec3 p=position;p.xz+=cameraPosition.xz;p.y=hgt(p.xz-vec2(0.,adv),t)*exp(-length(position.xz)*.006);W=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:js+`
varying vec3 W;
void main(){vec2 p=W.xz;vec2 q=p-vec2(0.,adv);float d=distance(W,cameraPosition);float calmc=smoothstep(80.,20.,distance(p,COVE));
 vec2 n=(texture2D(wv,q*.045+t*vec2(.008,.011)).xy-.5)*1.1+(texture2D(wv,q*.13-t*vec2(.014,.009)).xy-.5)*.9+(texture2D(wv,q*.42+t*vec2(.02,-.026)).xy-.5)*.55*exp(-d*.02);
 n*=mix(.52,.30,calmc)*(1./(1.+d*.0022));
 vec2 b=p-vec2(0.,bz);float back=b.y-3.6;
 float wk=0.,vv=0.;if(back>-7.){float w=.9+max(back,0.)*.13;float core=exp(-b.x*b.x/(w*w))*exp(-max(back,0.)*.035)*step(0.,back);float arm=abs(abs(b.x)-(1.2+(back+6.5)*.32));vv=exp(-arm*arm*1.6/(1.+max(back,0.)*.05))*exp(-(back+7.)*.045);
  float f=texture2D(fl,vec2(b.x*.16,q.y*.06)).g*.6+texture2D(fl,vec2(b.x*.3,q.y*.12)).r*.55;wk=(smoothstep(.46,.95,f+core*.62-.16)*smoothstep(.02,.35,core)+vv*smoothstep(.45,.85,f)*.75)*cr;n+=vec2(sign(b.x),.3)*vv*.22*cr;}
 vec3 V=normalize(cameraPosition-W);
 if(uw>.5){vec3 NN=normalize(vec3(-n.x*1.6,-1.,-n.y*1.6));vec3 R=refract(-V,NN,1.33);vec3 c;if(dot(R,R)<.01)c=mix(DEEP*2.,SHAL*.7,.5+.5*n.x*3.);else c=sky(normalize(R),0.)*.75+SC*pow(max(dot(normalize(R),SUN),0.),14.)*1.1;c=mix(c,SHAL*1.1,.35)+caus(p*1.3)*vec3(.55,.95,.85)*.55;
  gl_FragColor=vec4(fin(fogit(c,W)),1.);return;}
 vec3 NN=normalize(vec3(n.x,1.,n.y));float nv=max(dot(NN,V),0.02);float fr=.02+.98*pow(1.-nv,5.);fr=min(fr,.82);
 vec3 R=reflect(-V,NN);R.y=abs(R.y)+.01;vec3 rf=sky(normalize(R),.6);
 vec3 rd=refract(-V,NN,.75);float D=bed(p);vec2 h=p+rd.xz/max(-rd.y,.3)*D;float path=D/max(-rd.y,.3)+D*.6;
 vec3 T=exp(-path*vec3(.26,.040,.040));vec3 fl0=floorc(h)*boatsh(h,D)*SC*1.25;
 vec3 sc=mix(DEEP,SHAL,smoothstep(24.,5.,D));vec3 body=fl0*T+sc*(1.-T)*(.62+.38*SC);
 body*=mix(1.,boatsh(p,.6),.45);
 vec3 c=mix(body,rf,fr);
 float sp=max(dot(normalize(R),SUN),0.);float gl=pow(texture2D(wv,q*.9+t*.05).r*texture2D(wv,q*.7-t*.04).g*2.4,5.);c+=SC*(pow(sp,260.)*2.6+pow(sp,34.)*.22+pow(sp,60.)*gl*1.6);
 c=mix(c,vec3(.93,.97,1.)*(.55+.55*SC),clamp(wk,0.,.95));
 gl_FragColor=vec4(fin(fogit(c,W)),1.);}`}));r.frustumCulled=!1,Ve.add(r)}var Xl=new he(new Gn(130,130,90,90).rotateX(-Math.PI/2),new Te({uniforms:Ae,vertexShader:js.replace("precision highp float;","")+"varying vec3 W;void main(){vec3 p=position+vec3(0.,0.,-160.);p.y=-bed(p.xz);W=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:js+"varying vec3 W;void main(){gl_FragColor=vec4(fin(fogit(floorc(W.xz)*boatsh(W.xz,-W.y)*SC*1.5,W)),1.);}"}));Xl.frustumCulled=!1;Ve.add(Xl);var Ai=(i=.3,t="",e=!1)=>new Te({side:Ge,uniforms:Ae,vertexShader:`attribute vec3 col;varying vec3 W,n,k,o;void main(){vec4 q=${e?"instanceMatrix*":""}vec4(position,1.);vec4 w=modelMatrix*q;W=w.xyz;o=position;n=normalize(mat3(modelMatrix)*${e?"mat3(instanceMatrix)*":""}normal);k=col${e?"*instanceColor":""};gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:js+`varying vec3 W,n,k,o;void main(){vec3 N=normalize(n),v=normalize(cameraPosition-W);if(!gl_FrontFacing)N=-N;vec3 c=k;${t}
 vec3 am=mix(vec3(.20,.26,.30),mix(vec3(.40,.50,.62),HOR,.35)*1.25,.5+.5*N.y)+HOR*.16*max(N.z,0.);if(uw>.5)am=mix(SHAL*.5,SHAL*1.5,.5-.3*N.y)+caus(W.xz*1.4+W.y)*.5;
 float s=max(dot(N,SUN),0.);vec3 q=c*(am*.80+SC*s*1.75*(uw>.5?.4:1.));q+=SC*pow(max(dot(N,normalize(v+SUN)),0.),60.)*${i.toFixed(2)}+sky(reflect(-v,N)*vec3(1.,sign(reflect(-v,N).y),1.),0.)*pow(1.-max(dot(N,v),0.),4.)*${(i*.5).toFixed(2)};
 gl_FragColor=vec4(fin(fogit(q,W)),1.);}`}),Ke=(i,t)=>{i=i.index?i.toNonIndexed():i;let e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n.set(typeof t=="function"?t(i.attributes.position.getX(s),i.attributes.position.getY(s),i.attributes.position.getZ(s)):t,s*3);i.setAttribute("col",new Ue(n,3));for(let s of Object.keys(i.attributes))["position","normal","col"].includes(s)||i.deleteAttribute(s);return i},rs=i=>{let t=new _e;for(let e of["position","normal","col"]){let n=i.reduce((a,o)=>a+o.attributes[e].array.length,0),s=new Float32Array(n),r=0;for(let a of i)s.set(a.attributes[e].array,r),r+=a.attributes[e].array.length;t.setAttribute(e,new Ue(s,3))}return t},rn=(i,t,e,n,s,r,a,o=0)=>Ke(new Rn(i,t,e).rotateX(o).translate(n,s,r),a),xn=(...i)=>new F(...i),Le=(i,t,e,n,s,r=10)=>{let a=xn(...i),o=xn(...t),l=o.clone().sub(a),c=new jn(n,e,l.length(),r);c.applyQuaternion(new ke().setFromUnitVectors(xn(0,1,0),l.clone().normalize()));let u=a.addScaledVector(l,.5);return Ke(c.translate(u.x,u.y,u.z),s)},iu=(i,t,e,n,s,r=1)=>Ke(new vi(n,14,10).scale(1,r,1).translate(i,t,e),s),Wn=(i,t,e,n)=>{let s=[],r=[];for(let o=0;o<=i;o++)for(let l=0;l<=t;l++)s.push(...e(o/i,l/t));for(let o=0;o<i;o++)for(let l=0;l<t;l++){let c=o*(t+1)+l;r.push(c,c+1,c+t+1,c+1,c+t+2,c+t+1)}let a=new _e;return a.setAttribute("position",new Yt(s,3)),a.setIndex(r),a.computeVertexNormals(),Ke(a,n)},ao=new Tn;{let i=[.42,.22,.1],t=[.58,.36,.18],e=Me.hull,n=[],s=d=>1.38*Math.pow(1-Math.pow(d,3.4),.75)*(.86+.14*Math.min(1,d*4)),r=d=>.72+.62*d*d*d+.05*(1-d),a=d=>-.46*(1-Math.pow(d,5)),o=d=>4.1-8.6*d-0,l=(d,h)=>-.55*Math.pow(d,6)*h;n.push(Wn(60,64,(d,h)=>{let m=h*2-1,_=Math.abs(m),M=Math.sign(m)*s(d)*Math.pow(Math.sin(_*1.5708),.62),g=ze(a(d),r(d),Math.pow(_,1.55));return[M,g,o(d)+l(d,_)]},(d,h,m)=>{let _=(4.1-m)/8.6,M=r(Math.min(1,Math.max(0,_)));return h<.02?Me.bottom:h>M-.24&&h<M-.09?Me.stripe:e})),n.push(Wn(5,24,(d,h)=>{let m=h*2-1,_=Math.abs(m);return[Math.sign(m)*s(0)*Math.pow(Math.sin(_*1.5708),.62),ze(r(0),ze(a(0),r(0),Math.pow(_,1.55)),d),o(0)]},(d,h)=>h<.02?Me.bottom:e)),n.push(Wn(40,6,(d,h)=>[(h*2-1)*s(d)*.97,r(d)-(d>.74?.06:.42),o(d)+l(d,.8)],(d,h,m)=>Math.abs(d*7%1)<.1?[.34,.2,.1]:t));for(let d of[-1,1])for(let h=0;h<30;h++){let m=h/30,_=(h+1)/30;n.push(Le([d*s(m),r(m)+.02,o(m)+l(m,1)],[d*s(_),r(_)+.02,o(_)+l(_,1)],.055,.055,i,7))}n.push(Le([-s(0),r(0)+.02,o(0)],[s(0),r(0)+.02,o(0)],.055,.055,i,7));for(let d of[-1,1])n.push(rn(.44,.09,3.7,d*1,.72,1.7,t)),n.push(rn(.06,.4,3.7,d*.8,.5,1.7,e));n.push(rn(1.7,.09,.44,0,.72,3.6,t)),n.push(rn(.95,.95,.55,.18,.78,-1.15,e)),n.push(rn(1.02,.06,.62,.18,1.28,-1.13,i)),n.push(Ke(new Rn(.9,.42,.03).rotateX(-.35).translate(.18,1.52,-1.32),[.35,.5,.55])),n.push(Ke(new Ls(.19,.024,8,22).rotateX(-.5).translate(.18,1.24,-.78),i));let c=(d,h)=>2.42-.09*d*d-.012*(h-1)*(h-1);if(Me.roof&&n.push(Wn(14,16,(d,h)=>{let m=(h*2-1)*1.32,_=ze(-1.75,3.75,d);return[m,c(m,_),_]},d=>Math.abs(d)>1.16?Me.stripe:Me.canopy)),Me.roof)for(let d of[-1,1])for(let h of[-1.6,1,3.6])n.push(Le([d*1.22,r(.4)-.1,h],[d*1.22,c(1.22,h),h],.028,.028,[.8,.8,.78],8));n.push(Le([0,r(0),3.95],[0,2.1,4.35],.022,.018,i,7)),n.push(Wn(24,18,(d,h)=>[Math.sin(d*5)*.07*d,2.05-h*.36+.03*Math.sin(d*6),4.33+d*.62],(d,h,m)=>Math.abs(m-4.64)<.075&&h>1.73&&h<1.99?((m*26|0)+(h*26|0))%2?[.75,.03,.03]:[.95,.95,.95]:h>1.92?[.7,.04,.04]:h>1.8?[.92,.92,.92]:[.03,.09,.4]));for(let d of[-1,1])for(let h of[-.5,2.4])n.push(Ke(new Cs(.12,.36,6,12).translate(d*1.48,.38,h),[.94,.94,.92]));let u=(d,h,m,_,M,g,p)=>{let y=[],R=[.62,.38,.25],T=p?[.12,.14,.2]:[.22,.24,.3];y.push(Le([0,0,0],[0,.52,.03],.15,.18,M,12),iu(0,.53,.03,.18,M,.6),Le([0,.55,.02],[0,.68,.02],.055,.05,R),iu(0,.79,0,.115,R,1.12),Ke(new vi(.13,14,8,0,6.3,0,1.6).translate(0,.81,.01),g)),p?y.push(Le([-.09,0,0],[-.1,-.82,0],.085,.06,T),Le([.09,0,0],[.1,-.82,0],.085,.06,T),rn(.2,.02,.16,0,.83,-.14,g)):y.push(Le([-.09,0,0],[-.1,.02,-.4],.085,.07,T),Le([.09,0,0],[.1,.02,-.4],.085,.07,T),Le([-.1,.02,-.4],[-.1,-.4,-.42],.06,.045,R),Le([.1,.02,-.4],[.1,-.4,-.42],.06,.045,R)),y.push(Le([-.2,.5,.02],[-.26,.26,-.16],.05,.042,M),Le([-.26,.26,-.16],[-.12,p?.3:.12,-.42],.042,.035,R),Le([.2,.5,.02],[.26,.26,-.16],.05,.042,M),Le([.26,.26,-.16],[.12,p?.3:.12,-.42],.042,.035,R));let A=rs(y);return A.rotateY(_),A.translate(d,h,m),A};n.push(u(.18,1.2,-.42,0,[.92,.92,.9],[.92,.92,.92],1),u(-1,.84,.6,-1.57,[.75,.2,.14],[.32,.2,.1]),u(-1,.84,1.5,-1.4,[.9,.75,.3],[.14,.09,.06]),u(1,.84,1.1,1.57,[.2,.45,.6],[.85,.78,.6]),u(1,.84,2.6,1.5,[.9,.88,.84],[.5,.3,.14])),ao.add(new he(rs(n),Ai(.45)))}Ve.add(ao);var kl=[[-80,-300,46,17,1],[-30,-350,120,26,0],[-190,-420,150,30,0],[-330,-330,110,22,0],[40,-620,420,62,0],[-420,-700,380,80,0],[420,-520,300,58,0]],oo=(i,t)=>{let e=-6;for(let[n,s,r,a]of kl){let o=Math.hypot((i-n)*(a>40?.62:1),(t-s)*(a>40?1.7:1.1))/r+tu(i*.022,t*.022,3)*.32;e=Math.max(e,a*(1-ai(.25,1,o))*(1+tu(i*.03+9,t*.03,3)*.35)+(o<1?1.2*ai(1,.94,o):0)-1.5*ai(.9,1.1,o))}return e};{let i=Xn?170:260,t=Xn?120:190,e=new Gn(1500,880,i,t).rotateX(-Math.PI/2),n=e.attributes.position;for(let o=0;o<n.count;o++){let l=n.getX(o),c=n.getZ(o)-600;n.setXYZ(o,l,oo(l,c),c)}e.computeVertexNormals();let s=e,r=n.count,a=new Float32Array(r*3).fill(1);s.setAttribute("col",new Ue(a,3)),Ve.add(new he(s,Ai(0,"float f=texture2D(fl,W.xz*.021).g,r=texture2D(rk,vec2(W.x+W.z,W.y*2.)*.045).b;c=mix(vec3(.13,.17,.06),vec3(.30,.29,.12),f);c=mix(c,vec3(.74,.67,.54)*(.55+.6*r),max(smoothstep(3.4,1.4,W.y+f*1.5),smoothstep(.72,.5,N.y)));")))}{let i=Ke(new Ps(1,1),[1,1,1]),t=new $t,e=[];for(let r=0;r<9e3&&e.length<(Xn?700:1700);r++){let a=pe(),o=kl[a<.32?1:a<.55?2:a<.7?3:a<.8?0:4],l=o[0]+(pe()*2-1)*o[2],c=o[1]+(pe()*2-1)*o[2]*.8,u=oo(l,c);u>3&&!(Math.hypot(l+80,c+300)<42)&&e.push([l,u,c,(1.7+pe()*2.4)*(o===kl[4]?1.7:1)])}let n=new _i(i,Ai(0,"c*=.7+.45*N.y;",!0),e.length),s=new kt;e.forEach(([r,a,o,l],c)=>{t.makeScale(l,l*(.85+pe()*.5),l),t.setPosition(r,a+l*.55,o),n.setMatrixAt(c,t),n.setColorAt(c,s.setRGB(.1+pe()*.08,.17+pe()*.08,.05))}),n.frustumCulled=!1,Ve.add(n)}if(Me.town){let i=[.66,.27,.13],t=[Ke(new Rn(1,1,1).translate(0,.5,0),[1,1,1]),Ke(new jn(.001,.76,.36,4,1).rotateY(Math.PI/4).translate(0,1.18,0),i)],e=rs(t),n=[],s=[[.9,.78,.58],[.88,.62,.42],[.93,.88,.78],[.8,.5,.38],[.9,.72,.5],[.72,.62,.52]];for(let h=0;h<9e3&&n.length<(Xn?170:300);h++){let m=-80+(pe()*2-1)*46,_=-300+(pe()*2-1)*42,M=oo(m,_);if(M<1.3||Math.hypot(m+78,_+302)<8)continue;let g=4.2+pe()*3,p=4.2+pe()*3.5;n.some(y=>Math.hypot(y[0]-m,y[2]-_)<(y[3]+g)*.4)||n.push([m,M,_,g,p,5.5+pe()*5.5,pe()])}let r=new _i(e,Ai(0,`if(o.y<.99&&o.y>.02){vec2 u=vec2((abs(n.x)>abs(n.z)?o.z:o.x)*3.,o.y*3.2);vec2 f=abs(fract(u)-.5);float wi=step(f.x,.15)*step(f.y,.22);c=mix(c,vec3(.10,.13,.13),wi*.85*step(.5,abs(N.x)+abs(N.z)));}else if(o.y>1.){c=mix(k,${Ei(i)}*(.8+.4*texture2D(fl,W.xz*.2).r),1.);}`,!0),n.length),a=new $t,o=new ke,l=new kt;n.forEach((h,m)=>{o.setFromAxisAngle(xn(0,1,0),Math.round(h[6]*3)*.4-.5+h[6]*.3),a.compose(xn(h[0],h[1]-1.2,h[2]),o,xn(h[3],h[5],h[4])),r.setMatrixAt(m,a);let _=s[m%6];r.setColorAt(m,l.setRGB(..._))}),r.frustumCulled=!1,Ve.add(r);let c=oo(-78,-302)-1,u=[.9,.84,.72],d=[rn(6.4,30,6.4,-78,c+15,-302,u),rn(7.2,1,7.2,-78,c+30,-302,[.8,.74,.62]),rn(5.6,6.5,5.6,-78,c+33.5,-302,u),rn(6.6,.8,6.6,-78,c+37,-302,[.8,.74,.62]),Ke(new Is(4,13,4).rotateY(Math.PI/4).translate(-78,c+43.6,-302),[.36,.42,.34]),rn(13,13,24,-67,c+6.5,-306,[.93,.88,.78]),Ke(new jn(.01,9.2,4.6,4,1).rotateY(Math.PI/4).scale(1.08,1,1.95).translate(-67,c+15.2,-306),i)];for(let h of[-1.2,1.2])for(let m of[-298.9,-305.1])d.push(rn(1.3,3.8,.6,-78+h,c+33.4,m,[.1,.1,.1]));Ve.add(new he(rs(d),Ai(0)))}var lo=[];if(Me.dolph){let i=l=>{let c=[[0,.015],[.05,.05],[.1,.065],[.14,.13],[.22,.215],[.36,.27],[.5,.255],[.66,.18],[.82,.085],[.93,.04],[1,.03]];for(let u=1;u<c.length;u++)if(l<=c[u][0]){let d=(l-c[u-1][0])/(c[u][0]-c[u-1][0]);return ze(c[u-1][1],c[u][1],d*d*(3-2*d)*.5+d*.5)}return .03},t=[.13,.17,.21],e=[.62,.66,.68],n=2.5,s=(l,c)=>c<-.07?e:c<.02?[.32,.38,.42]:t,r=(l,c,u)=>Wn(6,8,(d,h)=>{let m=h*6.2832,_=[ze(l[0][0],l[1][0],d),ze(l[0][1],l[1][1],d),ze(l[0][2],l[1][2],d)],M=ze(l[2],l[3],d),g=l[4];return[_[0]+(g==="v"?Math.sin(m)*c*(1-d*.8):0),_[1]+(g==="h"?Math.sin(m)*c*(1-d*.8):0),_[2]+Math.cos(m)*M*.5]},u),a=rs([Wn(44,18,(l,c)=>{let u=c*6.2832,d=i(l);return[Math.sin(u)*d*.92,Math.cos(u)*d-(l<.13?.045:0),(l-.42)*n]},s),r([[0,.22,.1],[0,.56,.36],.46,.05,"v"],.03,t),r([[.16,-.12,-.42],[.52,-.3,-.12],.24,.04,"h"],.025,t),r([[-.16,-.12,-.42],[-.52,-.3,-.12],.24,.04,"h"],.025,t),r([[0,0,1.4],[.4,0,1.62],.3,.05,"h"],.03,t),r([[0,0,1.4],[-.4,0,1.62],.3,.05,"h"],.03,t)]),o=Ai(.35);o.vertexShader=o.vertexShader.replace("vec4 q=vec4(position,1.);","vec3 pp=position;pp.y-=pp.z*pp.z*.13;vec4 q=vec4(pp,1.);");for(let l=0;l<3;l++){let c=new he(a,o);c.scale.setScalar(1-.12*l),c.frustumCulled=!1,Ve.add(c),lo.push(c)}}var oi=new Es((()=>{let i=new _e,t=150;return i.setAttribute("position",new Yt(new Float32Array(t*3),3)),i.setAttribute("a",new Yt(new Float32Array(t),1)),i})(),new Te({transparent:!0,depthWrite:!1,uniforms:{px:{value:1}},vertexShader:"attribute float a;uniform float px;varying float k;void main(){k=a;vec4 e=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*e;gl_PointSize=min(px*.11*(1.4-a*.5)/-e.z,40.);}",fragmentShader:"precision highp float;varying float k;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.97,.93,smoothstep(.5,.1,d)*k*.8);}"}));oi.frustumCulled=!1;oi.renderOrder=4;Ve.add(oi);var a0=[...Array(150)].map(()=>[pe(),pe(),pe(),pe()]);function o0(i,t){let e=oi.geometry.attributes.position,n=oi.geometry.attributes.a;lo.forEach((s,r)=>{let o=(i+r*.62)%3.1/3.1,l=3.9+r*1.25+Math.sin(r*4)*.3,c=.4,u,d,h,m=-1.2-r*1.7,_=o/c;if(o<c)d=-1+Math.sin(_*Math.PI)*(2.25-.25*r),u=ze(1.9,-1.9,_),h=Math.cos(_*Math.PI)*.95;else{let M=(o-c)/(1-c);d=-1-Math.sin(M*Math.PI)*.9,u=ze(-1.9,1.9,M),h=-Math.cos(M*Math.PI)*.5}s.position.set(l,d,t+m+u),s.rotation.set(h,0,0),s.visible=Ae.uw.value<.5||!0;for(let M=0;M<50;M++){let g=r*50+M,p=a0[g],y=M<25,R=y?.09:.91,T=(_-R)*3.1*c,A=T/.75,b=t+m+ze(1.9,-1.9,R),f=A>0&&A<1&&o<.7,S=p[0]*6.283,I=.5+p[1]*1.1;e.setXYZ(g,l+Math.cos(S)*I*.55*Math.max(T,0),Math.max(-.2,(1.3+p[2]*1.9)*T-4.4*T*T),b+Math.sin(S)*I*.6*Math.max(T,0)+(y?-.4:0)*T),n.setX(g,f?1-A:0)}}),e.needsUpdate=n.needsUpdate=!0,oi.visible=lo.length>0}var uo=Xn?90:190,wi=new _i(rs([Wn(10,8,(i,t)=>{let e=t*6.2832,n=.06*Math.sin(Math.pow(i,.7)*3.1416)+.004;return[Math.sin(e)*n*.45,Math.cos(e)*n,(i-.5)*.36]},(i,t)=>t>.01?[.16,.3,.36]:[.85,.9,.9]),Wn(1,2,(i,t)=>[0,(t-.5)*.13*i,.16+i*.08],[.4,.5,.5])]),Ai(.9,"",!0),uo);wi.frustumCulled=!1;for(let i=0;i<uo;i++)wi.setColorAt(i,new kt(1,1,1));Ve.add(wi);var su=new $t,ru=new ke,l0=[...Array(uo)].map(()=>[pe(),pe(),pe()]);function c0(i,t){for(let e=0;e<uo;e++){let n=l0[e],s=i*.16+n[0]*2.6+Math.sin(i*.3+n[1]*5)*.05,r=4.6+n[1]*1.6;ru.setFromAxisAngle(xn(0,1,0),-s+Math.PI+Math.sin(i*7+e)*.12),su.compose(xn(-1.5+Math.cos(s)*r,-2.75+n[2]*1.1+Math.sin(i*.5+e)*.05,t-1.5+Math.sin(s)*r),ru,xn(1,1,1).multiplyScalar(.5+n[2]*.45)),wi.setMatrixAt(e,su)}wi.instanceMatrix.needsUpdate=!0}var co=new Tn;for(let i=0;i<7;i++){let t=new he(new Gn(.9+i*.22,11),new Te({transparent:!0,depthWrite:!1,blending:Os,side:Ge,uniforms:{t:Ae.t,i:{value:i}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;varying vec2 q;uniform float t,i;void main(){float e=smoothstep(0.,.5,q.x)*smoothstep(1.,.5,q.x);gl_FragColor=vec4(vec3(.55,.95,.85)*e*e*q.y*q.y*(.16+.08*sin(t*.7+i*1.9)),1.);}"}));t.position.set(-5+i*1.7,-4.4,-3.5+i%3*1.5),t.rotation.z=-.42-.04*i,t.renderOrder=6,co.add(t)}Ve.add(co);var h0=[[0,[4.6,2.3,12.6],[-5.6,1.5,-12]],[.27,[15.2,1.9,2.6],[1.2,1.1,2]],[.4,[14,2.6,2.6],[.9,.7,1.6]],[.56,[8.6,8.4,8.4],[-1.6,.2,.6]],[.74,[2.8,12.6,4.6],[-.1,0,-.6]],[.88,[3.6,1.9,10.4],[-2.4,1.3,-4]],[1,[4.6,-2.5,7.4],[-.3,-1.25,-.8]]],u0=[[0,[3.6,3.4,15.5],[-1.4,-4.2,-12]],[.27,[19,3,3.6],[1.6,-2.2,-1.6]],[.4,[18,3.4,2.6],[1.4,-2.4,-1.4]],[.56,[9.5,12.5,11],[-.6,-2.2,-.4]],[.74,[1.6,18,5.5],[0,0,1.2]],[.88,[6.5,2.4,8.5],[0,-.6,-.4]],[1,[4,-2.5,7.2],[-.2,-1.5,-.8]]],au=0,Ks=0,uu=0,du=0,ho=0,Gl=0,Jv=xn(),$v=xn(),ou=(i,t,e)=>{let n=0;for(;n<i.length-2&&t>i[n+1][0];)n++;let s=Math.min(1,Math.max(0,(t-i[n][0])/(i[n+1][0]-i[n][0]))),r=u=>i[Math.min(i.length-1,Math.max(0,u))][e],a=r(n-1),o=r(n),l=r(n+1),c=r(n+2);return[0,1,2].map(u=>.5*(2*o[u]+(l[u]-a[u])*s*.7+(3*(l[u]-o[u])*2-(2*(l[u]-a[u])*.7+(c[u]-o[u])*.7))*s*s+(2*(o[u]-l[u])*2+(l[u]-a[u]+(c[u]-o[u]))*.7)*s*s*s))};function fu(i,t){let e=Be.aspect<.85,n=e?u0:h0,s=ai(0,.62,i),r=-160*s+0;Be.fov=e?56:44,Be.updateProjectionMatrix(),Ae.bz.value=r,Ae.cr.value=1-ai(.44,.6,i),Ae.adv.value=Qs;let a=ou(n,i,1),o=ou(n,i,2);Be.position.set(a[0]+ho*.35,a[1]+Gl*.18*(i<.8?1:.3),a[2]+r),Be.lookAt(o[0]+ho*.2,o[1],o[2]+r);let l=(h,m)=>nu(h,r+m-Qs,t),c=(l(0,-3)+l(0,3)+l(1,0)+l(-1,0))/4;ao.position.set(0,c*.9-.02,r),ao.rotation.set((l(0,3)-l(0,-3))*-.1+.018*Ae.cr.value,0,(l(1.2,0)-l(-1.2,0))*.22);let u=nu(Be.position.x,Be.position.z-Qs,t);Ae.uw.value=Be.position.y<u?1:0,Math.abs(Be.position.y-u)<.13&&(Be.position.y=u+(Ae.uw.value?-.13:.13)),Xl.visible=wi.visible=co.visible=Ae.uw.value>.5,co.position.z=r,wi.visible&&c0(t,r);let d=ai(.1,.2,i)*(1-ai(.5,.6,i));lo.forEach(h=>h.visible=d>.01),oi.visible=d>.01&&!Ae.uw.value,d>.01&&o0(t,r+(1-d)*0)}var Qs=0,d0=()=>{let i=cu.getBoundingClientRect();return Math.min(1,Math.max(0,-i.top/(i.height-innerHeight)))};function tr(){let i=Ol.clientWidth,t=Ol.clientHeight;ss.setPixelRatio(Math.min(devicePixelRatio||1,Xn?1.6:1.75,Math.sqrt(145e4/(i*t)))*$s),ss.setSize(i,t,!1),Be.aspect=i/t,i/t>.85?Be.setViewOffset(i,t,-i*.15,0,i,t):Be.clearViewOffset(),oi.material.uniforms.px.value=t*ss.getPixelRatio()}function fo(){fu(Ks,Ae.t.value),ss.render(Ve,Be)}addEventListener("resize",()=>{tr(),fo()});addEventListener("pointermove",i=>{i.pointerType==="mouse"&&(uu=i.clientX/innerWidth*2-1,du=1-i.clientY/innerHeight*2)},{passive:!0});tr();var Vl=0,Fl=0,lu=0;function pu(i){requestAnimationFrame(pu);let t=i-Vl,e=Math.min(.05,t/1e3);if(Vl=i,cu.getBoundingClientRect().bottom<-40||document.hidden)return;Bl||(Ae.t.value+=e,Qs+=e*3.6*(1-ai(.44,.6,Ks))),au=d0();let n=Bl?1:1-Math.exp(-e*5);if(Ks+=(au-Ks)*n,ho+=(uu-ho)*n*.4,Gl+=(du-Gl)*n*.4,fo(),!ro&&lu++>12&&(Fl+=t,lu%40===0)){let s=Fl/40;Fl=0,s>27?Ul&&s>Ul*.85?($s=Math.min(1,$s/.72),ro=1,tr()):$s>.55?(Ul=s,$s*=.72,tr()):ro=1:ro=1}Hl>=3&&document.documentElement.classList.add("ready")}if(hu)window.shot=(i,t=3.2)=>(Ae.t.value=t,Qs=t*3.6,Ks=i,tr(),fo(),Hl);else{let i=()=>requestAnimationFrame(t=>{Vl=t,pu(t)});fu(0,0),ss.compileAsync(Ve,Be).then(i,i)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
