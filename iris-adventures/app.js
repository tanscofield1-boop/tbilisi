(()=>{var Fc=0,Jo=1,Oc=2;var zs=1,Bc=2,ns=3,ri=0,Ee=1,Fe=2,yi=0,is=1,Gs=2,Zo=3,Ko=4,zc=5;var Mi=100,Gc=101,kc=102,Vc=103,Hc=104,Wc=200,Xc=201,qc=202,Yc=203,$o=204,Qo=205,Jc=206,Zc=207,Kc=208,$c=209,Qc=210,jc=211,th=212,eh=213,nh=214,Fr=0,Or=1,Br=2,Xi=3,zr=4,Gr=5,kr=6,Vr=7,jo=0,ih=1,sh=2,Tn=0,tl=1,el=2,nl=3,il=4,sl=5,rl=6,al=7;var ol=300,Wn=301,ai=302,ks=303,Vs=304,qi=1e3,yn=1001,Hr=1002,ce=1003,fa=1004;var ll=1005;var Ne=1006,rh=1007;var Si=1008;var qe=1009,cl=1010,hl=1011,ss=1012,pa=1013,fn=1014,Ye=1015,pn=1016,ma=1017,ga=1018,bi=1020,ul=35902,dl=35899,fl=1021,pl=1022,mn=1023,Sn=1026,An=1027,_a=1028,xa=1029,oi=1030,va=1031;var ya=1033,Hs=33776,Ws=33777,Xs=33778,qs=33779,Ma=35840,Sa=35841,ba=35842,Ea=35843,Ta=36196,Aa=37492,wa=37496,Ra=37488,Ca=37489,Ys=37490,Pa=37491,Ia=37808,La=37809,Da=37810,Na=37811,Ua=37812,Fa=37813,Oa=37814,Ba=37815,za=37816,Ga=37817,ka=37818,Va=37819,Ha=37820,Wa=37821,Xa=36492,qa=36494,Ya=36495,Ja=36283,Za=36284,Js=36285,Ka=36286;var vs=2300,Wr=2301,Dr=2302,ko=2303,Vo=2400,Ho=2401,Wo=2402;var ah=3200;var ml=0,oh=1,Xn="",He="srgb",xi="srgb-linear",ys="linear",Jt="srgb";var Nr=7680;var lh=519,ch=512,hh=513,uh=514,gl=515,dh=516,fh=517,_l=518,xl=519,ph=35044;var vl="300 es",tn=2e3,Ms=2001;function wu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Ru={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ru.Float16Array=Float16Array);function Cu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Yi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mh(){let i=Yi("canvas");return i.style.display="block",i}var oc={},Ji=null;function yl(...i){let t="THREE."+i.shift();Ji?Ji("log",t,...i):console.log(t,...i)}function gh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function It(...i){i=gh(i);let t="THREE."+i.shift();if(Ji)Ji("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ct(...i){i=gh(i);let t="THREE."+i.shift();if(Ji)Ji("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Mn(...i){let t=i.join(" ");t in oc||(oc[t]=!0,It(...i))}function _h(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var xh={[Fr]:Fr,[Br]:kr,[zr]:zr,[Xi]:Gr,[Or]:Or,[kr]:Br,[Vr]:Vr,[Gr]:Xi},bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},we=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xo=Math.PI/180,Xr=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(we[i&255]+we[i>>8&255]+we[i>>16&255]+we[i>>24&255]+"-"+we[t&255]+we[t>>8&255]+"-"+we[t>>16&15|64]+we[t>>24&255]+"-"+we[e&63|128]+we[e>>8&255]+"-"+we[e>>16&255]+we[e>>24&255]+we[n&255]+we[n>>8&255]+we[n>>16&255]+we[n>>24&255]).toLowerCase()}function Ht(i,t,e){return Math.max(t,Math.min(e,i))}function Pu(i,t){return(i%t+t)%t}function vo(i,t,e){return(1-e)*i+e*t}function $a(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ml(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Iu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ml(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Lu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ml(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],u=r[a+0],p=r[a+1],_=r[a+2],y=r[a+3];if(m!==y||l!==u||c!==p||h!==_){let g=l*u+c*p+h*_+m*y;g<0&&(u=-u,p=-p,_=-_,y=-y,g=-g);let f=1-o;if(g<.9995){let b=Math.acos(g),C=Math.sin(b);f=Math.sin(f*b)/C,o=Math.sin(o*b)/C,l=l*f+u*o,c=c*f+p*o,h=h*f+_*o,m=m*f+y*o}else{l=l*f+u*o,c=c*f+p*o,h=h*f+_*o,m=m*f+y*o;let b=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=b,c*=b,h*=b,m*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],m=r[a],u=r[a+1],p=r[a+2],_=r[a+3];return t[e]=o*_+h*m+l*p-c*u,t[e+1]=l*_+h*u+c*m-o*p,t[e+2]=c*_+h*p+o*u-l*m,t[e+3]=h*_-o*m-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),m=o(r/2),u=l(n/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*m+c*p*_,this._y=c*p*m-u*h*_,this._z=c*h*_+u*p*m,this._w=c*h*m-u*p*_;break;case"YXZ":this._x=u*h*m+c*p*_,this._y=c*p*m-u*h*_,this._z=c*h*_-u*p*m,this._w=c*h*m+u*p*_;break;case"ZXY":this._x=u*h*m-c*p*_,this._y=c*p*m+u*h*_,this._z=c*h*_+u*p*m,this._w=c*h*m-u*p*_;break;case"ZYX":this._x=u*h*m-c*p*_,this._y=c*p*m+u*h*_,this._z=c*h*_-u*p*m,this._w=c*h*m+u*p*_;break;case"YZX":this._x=u*h*m+c*p*_,this._y=c*p*m+u*h*_,this._z=c*h*_-u*p*m,this._w=c*h*m-u*p*_;break;case"XZY":this._x=u*h*m-c*p*_,this._y=c*p*m-u*h*_,this._z=c*h*_+u*p*m,this._w=c*h*m+u*p*_;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],m=e[10],u=n+o+m;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>m){let p=2*Math.sqrt(1+n-o-m);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>m){let p=2*Math.sqrt(1+o-n-m);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+m-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+l*c+a*m-o*h,this.y=n+l*h+o*c-r*m,this.z=s+l*m+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yo.copy(this).projectOnVector(t),this.sub(yo)}reflect(t){return this.sub(yo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yo=new U,lc=new en,Lt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],m=n[7],u=n[2],p=n[5],_=n[8],y=s[0],g=s[3],f=s[6],b=s[1],C=s[4],T=s[7],A=s[2],S=s[5],d=s[8];return r[0]=a*y+o*b+l*A,r[3]=a*g+o*C+l*S,r[6]=a*f+o*T+l*d,r[1]=c*y+h*b+m*A,r[4]=c*g+h*C+m*S,r[7]=c*f+h*T+m*d,r[2]=u*y+p*b+_*A,r[5]=u*g+p*C+_*S,r[8]=u*f+p*T+_*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=h*a-o*c,u=o*l-h*r,p=c*r-a*l,_=e*m+n*u+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=m*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mo.makeScale(t,e)),this}rotate(t){return Mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mo.makeRotation(-t)),this}translate(t,e){return Mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Mo=new Lt,cc=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hc=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Du(){let i={enabled:!0,workingColorSpace:xi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Jt&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Jt&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xn?ys:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xi]:{primaries:t,whitePoint:n,transfer:ys,toXYZ:cc,fromXYZ:hc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:Jt,toXYZ:cc,fromXYZ:hc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}var Vt=Du();function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ci,qr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ci===void 0&&(Ci=Yi("canvas")),Ci.width=t.width,Ci.height=t.height;let s=Ci.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ci}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gn(e[n]/255)*255):e[n]=Gn(e[n]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nu=0,Zi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(So(s[a].image)):r.push(So(s[a]))}else r=So(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function So(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var Uu=0,bo=new U,Ue=class i extends bn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=yn,s=yn,r=Ne,a=Si,o=mn,l=qe,c=i.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=Zs(),this.name="",this.source=new Zi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qi:t.x=t.x-Math.floor(t.x);break;case yn:t.x=t.x<0?0:1;break;case Hr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qi:t.y=t.y-Math.floor(t.y);break;case yn:t.y=t.y<0?0:1;break;case Hr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=ol;Ue.DEFAULT_ANISOTROPY=1;var se=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ht(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],m=l[8],u=l[1],p=l[5],_=l[9],y=l[2],g=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(m-y)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(m+y)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,T=(p+1)/2,A=(f+1)/2,S=(h+u)/4,d=(m+y)/4,M=(_+g)/4;return C>T&&C>A?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=S/n,r=d/n):T>A?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=S/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=d/r,s=M/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-_)*(g-_)+(m-y)*(m-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-_)/b,this.y=(m-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yr=class extends bn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ne,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ue({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ne,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends Yr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ss=class extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ce,this.minFilter=ce,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jr=class extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ce,this.minFilter=ce,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Kt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,m,u,p,_,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,m,u,p,_,y,g)}set(t,e,n,s,r,a,o,l,c,h,m,u,p,_,y,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=m,f[14]=u,f[3]=p,f[7]=_,f[11]=y,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Pi.setFromMatrixColumn(t,0).length(),r=1/Pi.setFromMatrixColumn(t,1).length(),a=1/Pi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*m,_=o*h,y=o*m;e[0]=l*h,e[4]=-l*m,e[8]=c,e[1]=p+_*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=_+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*m,_=c*h,y=c*m;e[0]=u+y*o,e[4]=_*o-p,e[8]=a*c,e[1]=a*m,e[5]=a*h,e[9]=-o,e[2]=p*o-_,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*m,_=c*h,y=c*m;e[0]=u-y*o,e[4]=-a*m,e[8]=_+p*o,e[1]=p+_*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*m,_=o*h,y=o*m;e[0]=l*h,e[4]=_*c-p,e[8]=u*c+y,e[1]=l*m,e[5]=y*c+u,e[9]=p*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=y-u*m,e[8]=_*m+p,e[1]=m,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*m+_,e[10]=u-y*m}else if(t.order==="XZY"){let u=a*l,p=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=-m,e[8]=c*h,e[1]=u*m+y,e[5]=a*h,e[9]=p*m-_,e[2]=_*m-p,e[6]=o*h,e[10]=y*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fu,t,Ou)}lookAt(t,e,n){let s=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),Zn.crossVectors(n,ke),Zn.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),Zn.crossVectors(n,ke)),Zn.normalize(),rr.crossVectors(ke,Zn),s[0]=Zn.x,s[4]=rr.x,s[8]=ke.x,s[1]=Zn.y,s[5]=rr.y,s[9]=ke.y,s[2]=Zn.z,s[6]=rr.z,s[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],m=n[5],u=n[9],p=n[13],_=n[2],y=n[6],g=n[10],f=n[14],b=n[3],C=n[7],T=n[11],A=n[15],S=s[0],d=s[4],M=s[8],D=s[12],R=s[1],N=s[5],B=s[9],I=s[13],z=s[2],H=s[6],Z=s[10],V=s[14],$=s[3],W=s[7],Q=s[11],gt=s[15];return r[0]=a*S+o*R+l*z+c*$,r[4]=a*d+o*N+l*H+c*W,r[8]=a*M+o*B+l*Z+c*Q,r[12]=a*D+o*I+l*V+c*gt,r[1]=h*S+m*R+u*z+p*$,r[5]=h*d+m*N+u*H+p*W,r[9]=h*M+m*B+u*Z+p*Q,r[13]=h*D+m*I+u*V+p*gt,r[2]=_*S+y*R+g*z+f*$,r[6]=_*d+y*N+g*H+f*W,r[10]=_*M+y*B+g*Z+f*Q,r[14]=_*D+y*I+g*V+f*gt,r[3]=b*S+C*R+T*z+A*$,r[7]=b*d+C*N+T*H+A*W,r[11]=b*M+C*B+T*Z+A*Q,r[15]=b*D+C*I+T*V+A*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],m=t[6],u=t[10],p=t[14],_=t[3],y=t[7],g=t[11],f=t[15],b=l*p-c*u,C=o*p-c*m,T=o*u-l*m,A=a*p-c*h,S=a*u-l*h,d=a*m-o*h;return e*(y*b-g*C+f*T)-n*(_*b-g*A+f*S)+s*(_*C-y*A+f*d)-r*(_*T-y*S+g*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=t[9],u=t[10],p=t[11],_=t[12],y=t[13],g=t[14],f=t[15],b=e*o-n*a,C=e*l-s*a,T=e*c-r*a,A=n*l-s*o,S=n*c-r*o,d=s*c-r*l,M=h*y-m*_,D=h*g-u*_,R=h*f-p*_,N=m*g-u*y,B=m*f-p*y,I=u*f-p*g,z=b*I-C*B+T*N+A*R-S*D+d*M;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/z;return t[0]=(o*I-l*B+c*N)*H,t[1]=(s*B-n*I-r*N)*H,t[2]=(y*d-g*S+f*A)*H,t[3]=(u*S-m*d-p*A)*H,t[4]=(l*R-a*I-c*D)*H,t[5]=(e*I-s*R+r*D)*H,t[6]=(g*T-_*d-f*C)*H,t[7]=(h*d-u*T+p*C)*H,t[8]=(a*B-o*R+c*M)*H,t[9]=(n*R-e*B-r*M)*H,t[10]=(_*S-y*T+f*b)*H,t[11]=(m*T-h*S-p*b)*H,t[12]=(o*D-a*N-l*M)*H,t[13]=(e*N-n*D+s*M)*H,t[14]=(y*C-_*A-g*b)*H,t[15]=(h*A-m*C+u*b)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,m=o+o,u=r*c,p=r*h,_=r*m,y=a*h,g=a*m,f=o*m,b=l*c,C=l*h,T=l*m,A=n.x,S=n.y,d=n.z;return s[0]=(1-(y+f))*A,s[1]=(p+T)*A,s[2]=(_-C)*A,s[3]=0,s[4]=(p-T)*S,s[5]=(1-(u+f))*S,s[6]=(g+b)*S,s[7]=0,s[8]=(_+C)*d,s[9]=(g-b)*d,s[10]=(1-(u+y))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Pi.set(s[0],s[1],s[2]).length(),o=Pi.set(s[4],s[5],s[6]).length(),l=Pi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),on.copy(this);let c=1/a,h=1/o,m=1/l;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=m,on.elements[9]*=m,on.elements[10]*=m,e.setFromRotationMatrix(on),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=tn,l=!1){let c=this.elements,h=2*r/(e-t),m=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===tn)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ms)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=tn,l=!1){let c=this.elements,h=2/(e-t),m=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===tn)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ms)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Pi=new U,on=new Kt,Fu=new U(0,0,0),Ou=new U(1,1,1),Zn=new U,rr=new U,ke=new U,uc=new Kt,dc=new en,jn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],m=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ht(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dc.setFromEuler(this),this.setFromQuaternion(dc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bu=0,fc=new U,Ii=new en,Nn=new Kt,ar=new U,fs=new U,zu=new U,Gu=new en,pc=new U(1,0,0),mc=new U(0,1,0),gc=new U(0,0,1),_c={type:"added"},ku={type:"removed"},Li={type:"childadded",child:null},Eo={type:"childremoved",child:null},To=!0,Ao=!0,dn=class i extends bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new jn,n=new en,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Lt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=To,this.matrixWorldAutoUpdate=Ao,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(pc,t)}rotateY(t){return this.rotateOnAxis(mc,t)}rotateZ(t){return this.rotateOnAxis(gc,t)}translateOnAxis(t,e){return fc.copy(t).applyQuaternion(this.quaternion),this.position.add(fc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pc,t)}translateY(t){return this.translateOnAxis(mc,t)}translateZ(t){return this.translateOnAxis(gc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ar.copy(t):ar.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(fs,ar,this.up):Nn.lookAt(ar,fs,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(Nn),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ct("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_c),Li.child=t,this.dispatchEvent(Li),Li.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ku),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_c),Li.child=t,this.dispatchEvent(Li),Li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,t,zu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,Gu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),m=a(t.shapes),u=a(t.skeletons),p=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),To}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),To=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ao}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ao=t}};dn.DEFAULT_UP=new U(0,1,0);var zn=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vu={type:"move"},Ki=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),f=this._getHandJoint(c,y);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=h.position.distanceTo(m.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new zn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ln={h:0,s:0,l:0},fi={h:0,s:0,l:0};function wo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Vt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Vt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Vt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Vt.workingColorSpace){if(t=Pu(t,1),e=Ht(e,0,1),n=Ht(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wo(a,r,t+1/3),this.g=wo(a,r,t),this.b=wo(a,r,t-1/3)}return Vt.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=vh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return Vt.workingToColorSpace(Re.copy(this),t),Math.round(Ht(Re.r*255,0,255))*65536+Math.round(Ht(Re.g*255,0,255))*256+Math.round(Ht(Re.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Vt.workingColorSpace){Vt.workingToColorSpace(Re.copy(this),e);let n=Re.r,s=Re.g,r=Re.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Vt.workingColorSpace){return Vt.workingToColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=He){Vt.workingToColorSpace(Re.copy(this),t);let e=Re.r,n=Re.g,s=Re.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ln),this.setHSL(ln.h+t,ln.s+e,ln.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ln),t.getHSL(fi),ln.s===0&&(ln.h=fi.h),fi.s===0&&(fi.h=ln.h);let n=vo(ln.h,fi.h,e),s=vo(ln.s,fi.s,e),r=vo(ln.l,fi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Re=new Xt;Xt.NAMES=vh;var Es=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},cn=new U,Un=new U,Ro=new U,Fn=new U,Di=new U,Ni=new U,xc=new U,Co=new U,Po=new U,Io=new U,Lo=new se,Do=new se,No=new se,Ts=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),cn.subVectors(t,e),s.cross(cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){cn.subVectors(s,e),Un.subVectors(n,e),Ro.subVectors(t,e);let a=cn.dot(cn),o=cn.dot(Un),l=cn.dot(Ro),c=Un.dot(Un),h=Un.dot(Ro),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let u=1/m,p=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Lo.setScalar(0),Do.setScalar(0),No.setScalar(0),Lo.fromBufferAttribute(t,e),Do.fromBufferAttribute(t,n),No.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Lo,r.x),a.addScaledVector(Do,r.y),a.addScaledVector(No,r.z),a}static isFrontFacing(t,e,n,s){return cn.subVectors(n,e),Un.subVectors(t,e),cn.cross(Un).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),cn.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Di.subVectors(s,n),Ni.subVectors(r,n),Co.subVectors(t,n);let l=Di.dot(Co),c=Ni.dot(Co);if(l<=0&&c<=0)return e.copy(n);Po.subVectors(t,s);let h=Di.dot(Po),m=Ni.dot(Po);if(h>=0&&m<=h)return e.copy(s);let u=l*m-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Di,a);Io.subVectors(t,r);let p=Di.dot(Io),_=Ni.dot(Io);if(_>=0&&p<=_)return e.copy(r);let y=p*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Ni,o);let g=h*_-p*m;if(g<=0&&m-h>=0&&p-_>=0)return xc.subVectors(r,s),o=(m-h)/(m-h+(p-_)),e.copy(s).addScaledVector(xc,o);let f=1/(g+y+u);return a=y*f,o=u*f,e.copy(n).addScaledVector(Di,a).addScaledVector(Ni,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},En=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hn):hn.fromBufferAttribute(r,a),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),or.copy(n.boundingBox)),or.applyMatrix4(t.matrixWorld),this.union(or)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ps),lr.subVectors(this.max,ps),Ui.subVectors(t.a,ps),Fi.subVectors(t.b,ps),Oi.subVectors(t.c,ps),!Uo(Hu,Ui,Fi,Oi,lr)))return!1;Kn.subVectors(Fi,Ui),$n.subVectors(Oi,Fi),pi.subVectors(Ui,Oi);let e=[0,-Kn.z,Kn.y,0,-$n.z,$n.y,0,-pi.z,pi.y,Kn.z,0,-Kn.x,$n.z,0,-$n.x,pi.z,0,-pi.x,-Kn.y,Kn.x,0,-$n.y,$n.x,0,-pi.y,pi.x,0];return Uo(e,Ui,Fi,Oi,lr)?(cr.crossVectors(Kn,$n),e=[cr.x,cr.y,cr.z],Uo(e,Ui,Fi,Oi,lr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},On=[new U,new U,new U,new U,new U,new U,new U,new U],hn=new U,or=new En,Ui=new U,Fi=new U,Oi=new U,Kn=new U,$n=new U,pi=new U,ps=new U,lr=new U,cr=new U,mi=new U,Hu=[1,0,0,0,1,0,0,0,1];function Uo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){mi.fromArray(i,r);let o=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),l=t.dot(mi),c=e.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var pe=new U,hr=new Wt,Wu=0,Ce=class extends bn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ph,this.updateRanges=[],this.gpuType=Ye,this.version=0,this._normalizationScale=t!==void 0?Ml(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)hr.fromBufferAttribute(this,e),hr.applyMatrix3(t),this.setXY(e,hr.x,hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix3(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix4(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyNormalMatrix(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.transformDirection(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Iu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lu(t,this.array)}};var As=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ws=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xu=new En,ms=new U,Fo=new U,kn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ms.subVectors(t,this.center);let e=ms.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ms,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ms.copy(t.center).add(Fo)),this.expandByPoint(ms.copy(t.center).sub(Fo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qu=0,je=new Kt,Oo=new dn,Bi=new U,Ve=new En,gs=new En,xn=new U,ur=new U,dr=new U,be=class i extends bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wu(t)?ws:As)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Lt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,n){return je.makeTranslation(t,e,n),this.applyMatrix4(je),this}scale(t,e,n){return je.makeScale(t,e,n),this.applyMatrix4(je),this}lookAt(t){return Oo.lookAt(t),Oo.updateMatrix(),this.applyMatrix4(Oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ve.setFromBufferAttribute(r),this.morphTargetsRelative?(ur.addVectors(this.boundingBox.min,Ve.min),dr.addVectors(this.boundingBox.max,Ve.max),this.boundingBox.expandByPoint(ur),this.boundingBox.expandByPoint(dr)):(this.boundingBox.expandByPoint(Ve.min),this.boundingBox.expandByPoint(Ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Ve.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];gs.setFromBufferAttribute(o),this.morphTargetsRelative?(ur.addVectors(Ve.min,gs.min),dr.addVectors(Ve.max,gs.max),Ve.expandByPoint(ur),Ve.expandByPoint(dr)):(Ve.expandByPoint(gs.min),Ve.expandByPoint(gs.max))}Ve.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)xn.fromBufferAttribute(o,c),l&&(Bi.fromBufferAttribute(t,c),xn.add(Bi)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ce(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new U,l[D]=new U;let h=new U,m=new U,u=new U,p=new Wt,_=new Wt,y=new Wt,g=new U,f=new U;function b(D,R,N){c[D]=c[R]=c[N]=1,h.fromBufferAttribute(n,D),m.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),p.fromBufferAttribute(r,D),_.fromBufferAttribute(r,R),y.fromBufferAttribute(r,N),m.sub(h),u.sub(h),_.sub(p),y.sub(p);let B=1/(_.x*y.y-y.x*_.y);isFinite(B)&&(g.copy(m).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(B),f.copy(u).multiplyScalar(_.x).addScaledVector(m,-y.x).multiplyScalar(B),o[D].add(g),o[R].add(g),o[N].add(g),l[D].add(f),l[R].add(f),l[N].add(f))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let D=0,R=C.length;D<R;++D){let N=C[D],B=N.start,I=N.count;for(let z=B,H=Math.min(t.count,B+I);z<H;z+=3)b(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let T=new U,A=new U,S=new U,d=new U;function M(D){S.fromBufferAttribute(s,D),d.copy(S);let R=o[D];T.copy(R),T.sub(S.multiplyScalar(S.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(d.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(d,T).normalize()),A.crossVectors(d,R);let B=A.dot(l[D])<0?-1:1;a.setXYZW(D,T.x,T.y,T.z,B)}for(let D=0,R=n.count;D<R;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,m=new U;if(t)for(let u=0,p=t.count;u<p;u+=3){let _=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,m=o.normalized,u=new c.constructor(l.length*h),p=0,_=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*h;for(let f=0;f<h;f++)u[_++]=c[p++]}return new Ce(u,h,m)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,u=c.length;m<u;m++){let p=c[m];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],m=r[c];for(let u=0,p=m.length;u<p;u++)h.push(m[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bo=new U,Yu=new U,Ju=new Lt,un=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Bo.subVectors(n,e).cross(Yu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Bo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ju.getNormalMatrix(t),s=this.coplanarPoint(Bo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zu=0,ti=class extends bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=is,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$o,this.blendDst=Qo,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nr,this.stencilZFail=Nr,this.stencilZPass=Nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bn=new U,zo=new U,fr=new U,pr=new U,Rs=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zo.copy(t).add(e).multiplyScalar(.5),fr.copy(e).sub(t).normalize(),pr.copy(this.origin).sub(zo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fr),o=pr.dot(this.direction),l=-pr.dot(fr),c=pr.lengthSq(),h=Math.abs(1-a*a),m,u,p,_;if(h>0)if(m=a*l-o,u=a*o-l,_=r*h,m>=0)if(u>=-_)if(u<=_){let y=1/h;m*=y,u*=y,p=m*(m+a*u+2*o)+u*(a*m+u+2*l)+c}else u=r,m=Math.max(0,-(a*u+o)),p=-m*m+u*(u+2*l)+c;else u=-r,m=Math.max(0,-(a*u+o)),p=-m*m+u*(u+2*l)+c;else u<=-_?(m=Math.max(0,-(-a*r+o)),u=m>0?-r:Math.min(Math.max(-r,-l),r),p=-m*m+u*(u+2*l)+c):u<=_?(m=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(m=Math.max(0,-(a*r+o)),u=m>0?r:Math.min(Math.max(-r,-l),r),p=-m*m+u*(u+2*l)+c);else u=a>0?-r:r,m=Math.max(0,-(a*u+o)),p=-m*m+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(zo).addScaledVector(fr,u),p}intersectSphere(t,e){if(t.radius<0)return null;Bn.subVectors(t.center,this.origin);let n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-u.z)*m,l=(t.max.z-u.z)*m):(o=(t.max.z-u.z)*m,l=(t.min.z-u.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=t.x-a.x,u=t.y-a.y,p=t.z-a.z,_=e.x-a.x,y=e.y-a.y,g=e.z-a.z,f=n.x-a.x,b=n.y-a.y,C=n.z-a.z,T=Math.abs(l),A=Math.abs(c),S=Math.abs(h),d,M,D,R,N,B,I,z,H,Z,V,$;if(T>=A&&T>=S?(D=l,B=m,H=_,$=f,l>=0?(d=c,M=h,R=u,N=p,I=y,z=g,Z=b,V=C):(d=h,M=c,R=p,N=u,I=g,z=y,Z=C,V=b)):A>=S?(D=c,B=u,H=y,$=b,c>=0?(d=h,M=l,R=p,N=m,I=g,z=_,Z=C,V=f):(d=l,M=h,R=m,N=p,I=_,z=g,Z=f,V=C)):(D=h,B=p,H=g,$=C,h>=0?(d=l,M=c,R=m,N=u,I=_,z=y,Z=f,V=b):(d=c,M=l,R=u,N=m,I=y,z=_,Z=b,V=f)),D===0)return null;let W=d/D,Q=M/D,gt=1/D,_t=R-W*B,zt=N-Q*B,J=I-W*H,ft=z-Q*H,vt=Z-W*$,Tt=V-Q*$,pt=vt*ft-Tt*J,Nt=_t*Tt-zt*vt,de=J*zt-ft*_t;if(s){if(pt<0||Nt<0||de<0)return null}else if((pt<0||Nt<0||de<0)&&(pt>0||Nt>0||de>0))return null;let At=pt+Nt+de;if(At===0)return null;let Zt=gt*(pt*B+Nt*H+de*$);return(At>0?Zt<0:Zt>0)?null:this.at(Zt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zr=class extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vc=new Kt,gi=new Rs,mr=new kn,yc=new U,gr=new U,_r=new U,xr=new U,Mc=new U,Sc=new U,bc=new U,vr=new Wt,yr=new Wt,Mr=new Wt,Go=new se,Sr=new se,Ec=new U,br=new U,te=class extends dn{constructor(t=new be,e=new Zr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Sr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let m=l[c];m!==0&&(Go.fromBufferAttribute(a[c],e),o?Sr.addScaledVector(Go,m):Sr.addScaledVector(Go.sub(n),m))}n.add(Sr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(r),gi.copy(t.ray).recast(t.near),!(mr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(mr,yc)===null||gi.origin.distanceToSquared(yc)>(t.far-t.near)**2))&&(vc.copy(r).invert(),gi.copy(t.ray).applyMatrix4(vc),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let g=u[_],f=a[g.materialIndex],b=Math.max(g.start,p.start),C=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let T=b,A=C;T<A;T+=3){let S=o.getX(T),d=o.getX(T+1),M=o.getX(T+2);s=Er(this,f,t,n,c,h,m,S,d,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=_,f=y;g<f;g+=3){let b=o.getX(g),C=o.getX(g+1),T=o.getX(g+2);s=Er(this,a,t,n,c,h,m,b,C,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let g=u[_],f=a[g.materialIndex],b=Math.max(g.start,p.start),C=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let T=b,A=C;T<A;T+=3){let S=T,d=T+1,M=T+2;s=Er(this,f,t,n,c,h,m,S,d,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=_,f=y;g<f;g+=3){let b=g,C=g+1,T=g+2;s=Er(this,a,t,n,c,h,m,b,C,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Ku(i,t,e,n,s,r,a,o){let l;if(t.side===Ee?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ri,o),l===null)return null;br.copy(o),br.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(br);return c<e.near||c>e.far?null:{distance:c,point:br.clone(),object:i}}function Er(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,gr),i.getVertexAttribute("position",l,_r),i.getVertexAttribute("position",c,xr);let h=Ku(i,t,e,n,gr,_r,xr,Ec);if(h){let m=new U;Ts.getBarycoord(Ec,gr,_r,xr,m),s&&(i.getVertexAttribute("uv",o,vr),i.getVertexAttribute("uv",l,yr),i.getVertexAttribute("uv",c,Mr),h.uv=new Wt().addScaledVector(vr,m.x).addScaledVector(yr,m.y).addScaledVector(Mr,m.z)),r&&(i.getVertexAttribute("uv1",o,vr),i.getVertexAttribute("uv1",l,yr),i.getVertexAttribute("uv1",c,Mr),h.uv1=new Wt().addScaledVector(vr,m.x).addScaledVector(yr,m.y).addScaledVector(Mr,m.z)),a&&(i.getVertexAttribute("normal",o,Mc),i.getVertexAttribute("normal",l,Sc),i.getVertexAttribute("normal",c,bc),h.normal=new U().addScaledVector(Mc,m.x).addScaledVector(Sc,m.y).addScaledVector(bc,m.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Ts.getNormal(gr,_r,xr,u.normal),h.face=u,h.barycoord=m}return h}var Cs=class extends Ue{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ce,h=ce,m,u){super(null,a,o,l,c,h,s,r,m,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ps=class extends Ce{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zi=new Kt,Tc=new Kt,Tr=[],Ac=new En,$u=new Kt,_s=new te,xs=new kn,Is=class extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$u)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new En),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zi),Ac.copy(t.boundingBox).applyMatrix4(zi),this.boundingBox.union(Ac)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zi),xs.copy(t.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(n),t.ray.intersectsSphere(xs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zi),Tc.multiplyMatrices(n,zi),_s.matrixWorld=Tc,_s.raycast(t,Tr);for(let a=0,o=Tr.length;a<o;a++){let l=Tr[a];l.instanceId=r,l.object=this,e.push(l)}Tr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cs(new Float32Array(s*this.count),s,this.count,_a,Ye));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_i=new kn,Qu=new Wt(.5,.5),Ar=new U,vi=class{constructor(t=new un,e=new un,n=new un,s=new un,r=new un,a=new un){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=tn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],m=r[5],u=r[6],p=r[7],_=r[8],y=r[9],g=r[10],f=r[11],b=r[12],C=r[13],T=r[14],A=r[15];if(s[0].setComponents(c-a,p-h,f-_,A-b).normalize(),s[1].setComponents(c+a,p+h,f+_,A+b).normalize(),s[2].setComponents(c+o,p+m,f+y,A+C).normalize(),s[3].setComponents(c-o,p-m,f-y,A-C).normalize(),n)s[4].setComponents(l,u,g,T).normalize(),s[5].setComponents(c-l,p-u,f-g,A-T).normalize();else if(s[4].setComponents(c-l,p-u,f-g,A-T).normalize(),e===tn)s[5].setComponents(c+l,p+u,f+g,A+T).normalize();else if(e===Ms)s[5].setComponents(l,u,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(t){_i.center.set(0,0,0);let e=Qu.distanceTo(t.center);return _i.radius=.7071067811865476+e,_i.applyMatrix4(t.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ar.x=s.normal.x>0?t.max.x:t.min.x,Ar.y=s.normal.y>0?t.max.y:t.min.y,Ar.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wc=new Kt,Kr=class i{constructor(){this.coordinateSystem=tn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];wc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vi),n[s].setFromProjectionMatrix(wc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new vi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var $r=class extends ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rc=new Kt,Xo=new Rs,wr=new kn,Rr=new U,Ls=class extends dn{constructor(t=new be,e=new $r){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(s),wr.radius+=r,t.ray.intersectsSphere(wr)===!1)return;Rc.copy(s).invert(),Xo.copy(t.ray).applyMatrix4(Rc);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,m=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=u,y=p;_<y;_++){let g=c.getX(_);Rr.fromBufferAttribute(m,g),Cc(Rr,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(m.count,a.start+a.count);for(let _=u,y=p;_<y;_++)Rr.fromBufferAttribute(m,_),Cc(Rr,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Cc(i,t,e,n,s,r,a){let o=Xo.distanceSqToPoint(i);if(o<e){let l=new U;Xo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ds=class extends Ue{constructor(t=[],e=Wn,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Vn=class extends Ue{constructor(t,e,n=fn,s,r,a,o=ce,l=ce,c,h=Sn,m=1){if(h!==Sn&&h!==An)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:m};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ns=class extends Vn{constructor(t,e=fn,n=Wn,s,r,a=ce,o=ce,l,c=Sn){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Us=class extends Ue{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$i=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],m=[],u=0,p=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(m,2));function _(y,g,f,b,C,T,A,S,d,M,D){let R=T/d,N=A/M,B=T/2,I=A/2,z=S/2,H=d+1,Z=M+1,V=0,$=0,W=new U;for(let Q=0;Q<Z;Q++){let gt=Q*N-I;for(let _t=0;_t<H;_t++){let zt=_t*R-B;W[y]=zt*b,W[g]=gt*C,W[f]=z,c.push(W.x,W.y,W.z),W[y]=0,W[g]=0,W[f]=S>0?1:-1,h.push(W.x,W.y,W.z),m.push(_t/d),m.push(1-Q/M),V+=1}}for(let Q=0;Q<M;Q++)for(let gt=0;gt<d;gt++){let _t=u+gt+H*Q,zt=u+gt+H*(Q+1),J=u+(gt+1)+H*(Q+1),ft=u+(gt+1)+H*Q;l.push(_t,zt,ft),l.push(zt,J,ft),$+=6}o.addGroup(p,$,D),p+=$,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Qi=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],u=[],p=[],_=0,y=[],g=n/2,f=0;b(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(p,2));function b(){let T=new U,A=new U,S=0,d=(e-t)/n;for(let M=0;M<=r;M++){let D=[],R=M/r,N=R*(e-t)+t;for(let B=0;B<=s;B++){let I=B/s,z=I*l+o,H=Math.sin(z),Z=Math.cos(z);A.x=N*H,A.y=-R*n+g,A.z=N*Z,m.push(A.x,A.y,A.z),T.set(H,d,Z).normalize(),u.push(T.x,T.y,T.z),p.push(I,1-R),D.push(_++)}y.push(D)}for(let M=0;M<s;M++)for(let D=0;D<r;D++){let R=y[D][M],N=y[D+1][M],B=y[D+1][M+1],I=y[D][M+1];(t>0||D!==0)&&(h.push(R,N,I),S+=3),(e>0||D!==r-1)&&(h.push(N,B,I),S+=3)}c.addGroup(f,S,0),f+=S}function C(T){let A=_,S=new Wt,d=new U,M=0,D=T===!0?t:e,R=T===!0?1:-1;for(let B=1;B<=s;B++)m.push(0,g*R,0),u.push(0,R,0),p.push(.5,.5),_++;let N=_;for(let B=0;B<=s;B++){let z=B/s*l+o,H=Math.cos(z),Z=Math.sin(z);d.x=D*Z,d.y=g*R,d.z=D*H,m.push(d.x,d.y,d.z),u.push(0,R,0),S.x=H*.5+.5,S.y=Z*.5*R+.5,p.push(S.x,S.y),_++}for(let B=0;B<s;B++){let I=A+B,z=N+B;T===!0?h.push(z,z+1,I):h.push(z+1,z,I),M+=3}c.addGroup(f,M,T===!0?1:2),f+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Hn=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,m=t/o,u=e/l,p=[],_=[],y=[],g=[];for(let f=0;f<h;f++){let b=f*u-a;for(let C=0;C<c;C++){let T=C*m-r;_.push(T,-b,0),y.push(0,0,1),g.push(C/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){let C=b+c*f,T=b+c*(f+1),A=b+1+c*(f+1),S=b+1+c*f;p.push(C,T,S),p.push(T,A,S)}this.setIndex(p),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ei=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],m=new U,u=new U,p=[],_=[],y=[],g=[];for(let f=0;f<=n;f++){let b=[],C=f/n,T=a+C*o,A=t*Math.cos(T),S=Math.sqrt(t*t-A*A),d=0;f===0&&a===0?d=.5/e:f===n&&l===Math.PI&&(d=-.5/e);for(let M=0;M<=e;M++){let D=M/e,R=s+D*r;m.x=-S*Math.cos(R),m.y=A,m.z=S*Math.sin(R),_.push(m.x,m.y,m.z),u.copy(m).normalize(),y.push(u.x,u.y,u.z),g.push(D+d,1-C),b.push(c++)}h.push(b)}for(let f=0;f<n;f++)for(let b=0;b<e;b++){let C=h[f][b+1],T=h[f][b],A=h[f+1][b],S=h[f+1][b+1];(f!==0||a>0)&&p.push(C,T,S),(f!==n-1||l<Math.PI)&&p.push(T,A,S)}this.setIndex(p),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ji=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],m=[],u=new U,p=new U,_=new U;for(let y=0;y<=n;y++){let g=a+y/n*o;for(let f=0;f<=s;f++){let b=f/s*r;p.x=(t+e*Math.cos(g))*Math.cos(b),p.y=(t+e*Math.cos(g))*Math.sin(b),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),_.subVectors(p,u).normalize(),h.push(_.x,_.y,_.z),m.push(f/s),m.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let f=(s+1)*y+g-1,b=(s+1)*(y-1)+g-1,C=(s+1)*(y-1)+g,T=(s+1)*y+g;l.push(f,b,T),l.push(b,C,T)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ei(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Pc(s))s.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Pc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Pe(i){let t={};for(let e=0;e<i.length;e++){let n=Ei(i[e]);for(let s in n)t[s]=n[s]}return t}function Pc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ju(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Vt.workingColorSpace}var yh={clone:Ei,merge:Pe},td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_e=class extends ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=td,this.fragmentShader=ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ei(t.uniforms),this.uniformsGroups=ju(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new se().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qr=class extends _e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var jr=class extends ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ah,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ta=class extends ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Cr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ni=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ea=class extends ni{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vo,endingEnd:Vo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ho:r=t,o=2*e-n;break;case Wo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ho:a=t,l=2*n-e;break;case Wo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),y=_*_,g=y*_,f=-u*g+2*u*y-u*_,b=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*_+1,C=(-1-p)*g+(1.5+p)*y+.5*_,T=p*g-p*y;for(let A=0;A!==o;++A)r[A]=f*a[h+A]+b*a[c+A]+C*a[l+A]+T*a[m+A];return r}},na=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),m=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*m+a[l+u]*h;return r}},ia=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sa=class extends ni{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,m=this.outTangents;if(!h||!m){let _=(n-e)/(s-e),y=1-_;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*_;return r}let u=o*2,p=t-1;for(let _=0;_!==o;++_){let y=a[c+_],g=a[l+_],f=p*u+_*2,b=m[f],C=m[f+1],T=t*u+_*2,A=h[T],S=h[T+1],d=id(n,e,b,A,s);r[_]=Mh(d,y,C,S,g)}return r}};function Mh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function nd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function id(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Mh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=nd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Xe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gi(e,this.TimeBufferType),this.values=Gi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gi(t.times,Array),values:Gi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Cr(t.settings)&&(n.settings={inTangents:Gi(t.settings.inTangents,Array),outTangents:Gi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case vs:e=this.InterpolantFactoryMethodDiscrete;break;case Wr:e=this.InterpolantFactoryMethodLinear;break;case Dr:e=this.InterpolantFactoryMethodSmooth;break;case ko:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return It("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return Wr;case this.InterpolantFactoryMethodSmooth:return Dr;case this.InterpolantFactoryMethodBezier:return ko}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Cr(this.settings)&&(Ic(this.settings.inTangents,t),Ic(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Cr(this.settings)&&(Lc(this.settings.inTangents,t),Lc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ct("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ct("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ct("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ct("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Cu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ct("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Dr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let m=o*n,u=m-n,p=m+n;for(let _=0;_!==n;++_){let y=e[m+_];if(y!==e[u+_]||y!==e[p+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[m+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Cr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ic(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Lc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Xe.prototype.ValueTypeName="";Xe.prototype.TimeBufferType=Float32Array;Xe.prototype.ValueBufferType=Float32Array;Xe.prototype.DefaultInterpolation=Wr;var ii=class extends Xe{constructor(t,e,n){super(t,e,n)}};ii.prototype.ValueTypeName="bool";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=vs;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};ra.prototype.ValueTypeName="color";var aa=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};aa.prototype.ValueTypeName="number";var oa=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)en.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fs=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new oa(this.times,this.values,this.getValueSize(),t)}};Fs.prototype.ValueTypeName="quaternion";Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends Xe{constructor(t,e,n){super(t,e,n)}};si.prototype.ValueTypeName="string";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=vs;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};la.prototype.ValueTypeName="vector";var Ur={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Dc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Dc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Dc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ca=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,u=c.length;m<u;m+=2){let p=c[m],_=c[m+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sh=new ca,ts=class{constructor(t){this.manager=t!==void 0?t:Sh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ts.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki=new WeakMap,ha=class extends ts{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ur.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let m=ki.get(a);m===void 0&&(m=[],ki.set(a,m)),m.push({onLoad:e,onError:s})}return a}let o=Yi("img");function l(){h(),e&&e(this);let m=ki.get(this)||[];for(let u=0;u<m.length;u++){let p=m[u];p.onLoad&&p.onLoad(this)}ki.delete(this),r.manager.itemEnd(t)}function c(m){h(),s&&s(m),Ur.remove(`image:${t}`);let u=ki.get(this)||[];for(let p=0;p<u.length;p++){let _=u[p];_.onError&&_.onError(m)}ki.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ur.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Os=class extends ts{constructor(t){super(t)}load(t,e,n,s){let r=new Ue,a=new ha(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Pr=new U,Ir=new en,vn=new U,Bs=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pr,Ir,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pr,Ir,vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Pr,Ir,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pr,Ir,vn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qn=new U,Nc=new Wt,Uc=new Wt,De=class extends Bs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,Nc,Uc),e.subVectors(Uc,Nc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ua=class extends Bs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Vi=-90,Hi=1,es=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(Vi,Hi,t,e);s.layers=this.layers,this.add(s);let r=new De(Vi,Hi,t,e);r.layers=this.layers,this.add(r);let a=new De(Vi,Hi,t,e);a.layers=this.layers,this.add(a);let o=new De(Vi,Hi,t,e);o.layers=this.layers,this.add(o);let l=new De(Vi,Hi,t,e);l.layers=this.layers,this.add(l);let c=new De(Vi,Hi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,u,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},da=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bl="\\[\\]\\.:\\/",sd=new RegExp("["+bl+"]","g"),El="[^"+bl+"]",rd="[^"+bl.replace("\\.","")+"]",ad=/((?:WC+[\/:])*)/.source.replace("WC",El),od=/(WCOD+)?/.source.replace("WCOD",rd),ld=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",El),cd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",El),hd=new RegExp("^"+ad+od+ld+cd+"$"),ud=["material","materials","bones","map"],Lr=["__proto__","constructor","prototype"],qo=class{constructor(t,e,n){let s=n||ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sd,"")}static parseTrackName(t){let e=hd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ud.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(Lr.includes(n)||Lr.includes(e.objectIndex)||Lr.includes(s)||Lr.includes(r)){Ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ie.Composite=qo;ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray];ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _0=new Float32Array(1);var Yo=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Tl(i,t,e,n){let s=dd(n);switch(e){case fl:return i*t;case _a:return i*t/s.components*s.byteLength;case xa:return i*t/s.components*s.byteLength;case oi:return i*t*2/s.components*s.byteLength;case va:return i*t*2/s.components*s.byteLength;case pl:return i*t*3/s.components*s.byteLength;case mn:return i*t*4/s.components*s.byteLength;case ya:return i*t*4/s.components*s.byteLength;case Hs:case Ws:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xs:case qs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:case Ea:return Math.max(i,16)*Math.max(t,8)/4;case Ma:case ba:return Math.max(i,8)*Math.max(t,8)/2;case Ta:case Aa:case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wa:case Ys:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xa:case qa:case Ya:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ja:case Za:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Js:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dd(i){switch(i){case qe:case cl:return{byteLength:1,components:1};case ss:case hl:case pn:return{byteLength:2,components:1};case ma:case ga:return{byteLength:2,components:4};case fn:case pa:case Ye:return{byteLength:4,components:1};case ul:case dl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function pd(i){let t=new WeakMap;function e(l,c){let h=l.array,m=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,m),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let m=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,m);else{u.sort(s);let p=0;for(let _=1;_<u.length;_++){let y=u[p],g=u[_];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,u[p]=g)}u.length=p+1;for(let _=0,y=u.length;_<y;_++){let g=u[_];i.bufferSubData(h,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var md=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gd=`#ifdef USE_ALPHAHASH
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
#endif`,_d=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Md=`#ifdef USE_AOMAP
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
#endif`,Sd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bd=`#ifdef USE_BATCHING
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
#endif`,Ed=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ad=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rd=`#ifdef USE_IRIDESCENCE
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
#endif`,Cd=`#ifdef USE_BUMPMAP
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
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Od=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bd=`#define PI 3.141592653589793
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
} // validated`,zd=`vec3 transformedNormal = objectNormal;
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
#endif`,Gd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kd=`#ifdef USE_ENVMAP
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
#endif`,$d=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ef=`#ifdef USE_GRADIENTMAP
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
}`,nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,af=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,of=`#ifdef USE_ANISOTROPY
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
#endif`,lf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,df=`PhysicalMaterial material;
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
#endif`,ff=`uniform sampler2D dfgLUT;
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
}`,pf=`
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
#endif`,mf=`#if defined( RE_IndirectDiffuse )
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
#endif`,gf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_f=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ef=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tf=`#if defined( USE_POINTS_UV )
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
#endif`,Af=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,If=`#ifdef USE_MORPHTARGETS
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
#endif`,Lf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Df=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Of=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bf=`#ifdef USE_NORMALMAP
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
#endif`,zf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tp=`float getShadowMask() {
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
}`,ep=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,np=`#ifdef USE_SKINNING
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
#endif`,ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sp=`#ifdef USE_SKINNING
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
#endif`,rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ap=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,op=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cp=`#ifdef USE_TRANSMISSION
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
#endif`,hp=`#ifdef USE_TRANSMISSION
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gp=`uniform sampler2D t2D;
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`uniform float backgroundBlurriness;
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`#include <common>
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
}`,Sp=`#if DEPTH_PACKING == 3200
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
}`,bp=`#define DISTANCE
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
}`,Ep=`#define DISTANCE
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ap=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`uniform float scale;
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Cp=`#include <common>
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Ip=`#define LAMBERT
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
}`,Lp=`#define LAMBERT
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
}`,Dp=`#define MATCAP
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
}`,Np=`#define MATCAP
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
}`,Up=`#define NORMAL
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
}`,Fp=`#define NORMAL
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
}`,Op=`#define PHONG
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
}`,Bp=`#define PHONG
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
}`,zp=`#define STANDARD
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
}`,Gp=`#define STANDARD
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
}`,kp=`#define TOON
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
}`,Vp=`#define TOON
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
}`,Hp=`uniform float size;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,qp=`uniform vec3 color;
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
}`,Yp=`uniform float rotation;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:md,alphahash_pars_fragment:gd,alphamap_fragment:_d,alphamap_pars_fragment:xd,alphatest_fragment:vd,alphatest_pars_fragment:yd,aomap_fragment:Md,aomap_pars_fragment:Sd,batching_pars_vertex:bd,batching_vertex:Ed,begin_vertex:Td,beginnormal_vertex:Ad,bsdfs:wd,iridescence_fragment:Rd,bumpmap_pars_fragment:Cd,clipping_planes_fragment:Pd,clipping_planes_pars_fragment:Id,clipping_planes_pars_vertex:Ld,clipping_planes_vertex:Dd,color_fragment:Nd,color_pars_fragment:Ud,color_pars_vertex:Fd,color_vertex:Od,common:Bd,defaultnormal_vertex:zd,displacementmap_pars_vertex:Gd,displacementmap_vertex:kd,emissivemap_fragment:Vd,emissivemap_pars_fragment:Hd,colorspace_fragment:Wd,colorspace_pars_fragment:Xd,envmap_fragment:qd,envmap_common_pars_fragment:Yd,envmap_pars_fragment:Jd,envmap_pars_vertex:Zd,envmap_physical_pars_fragment:of,envmap_vertex:Kd,fog_vertex:$d,fog_pars_vertex:Qd,fog_fragment:jd,fog_pars_fragment:tf,gradientmap_pars_fragment:ef,lightmap_pars_fragment:nf,lights_lambert_fragment:sf,lights_lambert_pars_fragment:rf,lights_pars_begin:af,lights_toon_fragment:lf,lights_toon_pars_fragment:cf,lights_phong_fragment:hf,lights_phong_pars_fragment:uf,lights_physical_fragment:df,lights_physical_pars_fragment:ff,lights_fragment_begin:pf,lights_fragment_maps:mf,lights_fragment_end:gf,lightprobes_pars_fragment:_f,logdepthbuf_fragment:xf,logdepthbuf_pars_fragment:vf,logdepthbuf_pars_vertex:yf,logdepthbuf_vertex:Mf,map_fragment:Sf,map_pars_fragment:bf,map_particle_fragment:Ef,map_particle_pars_fragment:Tf,metalnessmap_fragment:Af,metalnessmap_pars_fragment:wf,morphinstance_vertex:Rf,morphcolor_vertex:Cf,morphnormal_vertex:Pf,morphtarget_pars_vertex:If,morphtarget_vertex:Lf,normal_fragment_begin:Df,normal_fragment_maps:Nf,normal_pars_fragment:Uf,normal_pars_vertex:Ff,normal_vertex:Of,normalmap_pars_fragment:Bf,clearcoat_normal_fragment_begin:zf,clearcoat_normal_fragment_maps:Gf,clearcoat_pars_fragment:kf,iridescence_pars_fragment:Vf,opaque_fragment:Hf,packing:Wf,premultiplied_alpha_fragment:Xf,project_vertex:qf,dithering_fragment:Yf,dithering_pars_fragment:Jf,roughnessmap_fragment:Zf,roughnessmap_pars_fragment:Kf,shadowmap_pars_fragment:$f,shadowmap_pars_vertex:Qf,shadowmap_vertex:jf,shadowmask_pars_fragment:tp,skinbase_vertex:ep,skinning_pars_vertex:np,skinning_vertex:ip,skinnormal_vertex:sp,specularmap_fragment:rp,specularmap_pars_fragment:ap,tonemapping_fragment:op,tonemapping_pars_fragment:lp,transmission_fragment:cp,transmission_pars_fragment:hp,uv_pars_fragment:up,uv_pars_vertex:dp,uv_vertex:fp,worldpos_vertex:pp,background_vert:mp,background_frag:gp,backgroundCube_vert:_p,backgroundCube_frag:xp,cube_vert:vp,cube_frag:yp,depth_vert:Mp,depth_frag:Sp,distance_vert:bp,distance_frag:Ep,equirect_vert:Tp,equirect_frag:Ap,linedashed_vert:wp,linedashed_frag:Rp,meshbasic_vert:Cp,meshbasic_frag:Pp,meshlambert_vert:Ip,meshlambert_frag:Lp,meshmatcap_vert:Dp,meshmatcap_frag:Np,meshnormal_vert:Up,meshnormal_frag:Fp,meshphong_vert:Op,meshphong_frag:Bp,meshphysical_vert:zp,meshphysical_frag:Gp,meshtoon_vert:kp,meshtoon_frag:Vp,points_vert:Hp,points_frag:Wp,shadow_vert:Xp,shadow_frag:qp,sprite_vert:Yp,sprite_frag:Jp},Qs=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ds(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $i(5,5,5),r=new _e({name:"CubemapFromEquirect",uniforms:Ei(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ee,blending:yi});r.uniforms.tEquirect.value=e;let a=new te(s,r),o=e.minFilter;return e.minFilter===Si&&(e.minFilter=Ne),new es(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},to=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new es(1,10,null),this._boxMesh=new te(new $i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Wn||t.mapping===ai?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function eo(i,t,e){return new Qs(i,{minFilter:Si,generateMipmaps:t,type:pn,colorSpace:xi,depthBuffer:e})}function as(i,t,e){return new _e({name:i,uniforms:t,vertexShader:Ot.cube_vert,fragmentShader:e,side:Ee,blending:yi,depthTest:!1,depthWrite:!1})}function bh(i){return as(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Eh(i){return as(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zp=256,Th=256,Kp=512,Rl=class{constructor(t){this._cubeMapGenerator=new to(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max($a(6/r),16),Zp),o=Math.min(2*a,Th),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=eo(a,!1,!1),n.texture.minFilter=Ne);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$p());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(m.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Wn||t.mapping===ai?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max($a(s),Th),Kp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=eo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $p(){return as("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var dt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},Rn={basic:{uniforms:Pe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Pe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Pe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Pe([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Pe([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Pe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Pe([dt.points,dt.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Pe([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Pe([dt.common,dt.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Pe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Pe([dt.sprite,dt.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distance:{uniforms:Pe([dt.common,dt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distance_vert,fragmentShader:Ot.distance_frag},shadow:{uniforms:Pe([dt.lights,dt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Rn.physical={uniforms:Pe([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var Qa={r:0,b:0,g:0},Qp=new Kt,Xh=new Lt;Xh.set(-1,0,0,0,1,0,0,0,1);function jp(i,t,e,n,s,r){let a=new Xt(0),o=s===!0?0:1,l,c,h=null,m=0,u=null,p=new WeakMap,_=null;function y(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let d=S.mapping;(d===Wn||d===ai||d===ks||d===Vs)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(A):S=t.get(S)}return S}function g(A){let S=A.background,d=p.get(A);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(A,d));let M=A.backgroundBlurriness;if(d.texture!==S||d.version!==S.pmremVersion||d.blurriness!==M){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;_===null&&(_=new Rl(i)),d.renderTarget=_.fromTexture(S,M,d.renderTarget),d.texture!==S&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),S.addEventListener("dispose",d.onTextureDispose),d.texture=S),d.version=S.pmremVersion,d.blurriness=M}return d.renderTarget.texture}function f(A){let S=!1,d=y(A);d===null?C(a,o):d&&d.isColor&&(C(d,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(A,S){let d=y(S);d&&d.isCubeTexture?(c===void 0&&(c=new te(new $i(1,1,1),new _e({name:"BackgroundCubeMaterial",uniforms:Ei(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Ee,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qp.makeRotationFromEuler(S.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xh),c.material.toneMapped=Vt.getTransfer(d.colorSpace)!==Jt,(h!==d||m!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,m=d.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new te(new Hn(2,2),new _e({name:"BackgroundMaterial",uniforms:Ei(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Vt.getTransfer(d.colorSpace)!==Jt,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||m!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,m=d.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function C(A,S){A.getRGB(Qa,Sl(i)),e.buffers.color.setClear(Qa.r,Qa.g,Qa.b,S,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,C(a,o)},render:f,addToRenderList:b,dispose:T}}function tm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,B,I,z,H){let Z=!1,V=m(N,z,I,B);r!==V&&(r=V,c(r.object)),Z=p(N,z,I,H),Z&&_(N,z,I,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,T(N,B,I,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function m(N,B,I,z){let H=z.wireframe===!0,Z=n[B.id];Z===void 0&&(Z={},n[B.id]=Z);let V=N.isInstancedMesh===!0?N.id:0,$=Z[V];$===void 0&&($={},Z[V]=$);let W=$[I.id];W===void 0&&(W={},$[I.id]=W);let Q=W[H];return Q===void 0&&(Q=u(l()),W[H]=Q),Q}function u(N){let B=[],I=[],z=[];for(let H=0;H<e;H++)B[H]=0,I[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:I,attributeDivisors:z,object:N,attributes:{},index:null}}function p(N,B,I,z){let H=r.attributes,Z=B.attributes,V=0,$=I.getAttributes();for(let W in $)if($[W].location>=0){let gt=H[W],_t=Z[W];if(_t===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(_t=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(_t=N.instanceColor)),gt===void 0||gt.attribute!==_t||_t&&gt.data!==_t.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function _(N,B,I,z){let H={},Z=B.attributes,V=0,$=I.getAttributes();for(let W in $)if($[W].location>=0){let gt=Z[W];gt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(gt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(gt=N.instanceColor));let _t={};_t.attribute=gt,gt&&gt.data&&(_t.data=gt.data),H[W]=_t,V++}r.attributes=H,r.attributesNum=V,r.index=z}function y(){let N=r.newAttributes;for(let B=0,I=N.length;B<I;B++)N[B]=0}function g(N){f(N,0)}function f(N,B){let I=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;I[N]=1,z[N]===0&&(i.enableVertexAttribArray(N),z[N]=1),H[N]!==B&&(i.vertexAttribDivisor(N,B),H[N]=B)}function b(){let N=r.newAttributes,B=r.enabledAttributes;for(let I=0,z=B.length;I<z;I++)B[I]!==N[I]&&(i.disableVertexAttribArray(I),B[I]=0)}function C(N,B,I,z,H,Z,V){V===!0?i.vertexAttribIPointer(N,B,I,H,Z):i.vertexAttribPointer(N,B,I,z,H,Z)}function T(N,B,I,z){y();let H=z.attributes,Z=I.getAttributes(),V=B.defaultAttributeValues;for(let $ in Z){let W=Z[$];if(W.location>=0){let Q=H[$];if(Q===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let gt=Q.normalized,_t=Q.itemSize,zt=t.get(Q);if(zt===void 0)continue;let J=zt.buffer,ft=zt.type,vt=zt.bytesPerElement,Tt=ft===i.INT||ft===i.UNSIGNED_INT||Q.gpuType===pa;if(Q.isInterleavedBufferAttribute){let pt=Q.data,Nt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,de=Q.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let At=0;At<W.locationSize;At++)f(W.location+At,pt.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let At=0;At<W.locationSize;At++)g(W.location+At);i.bindBuffer(i.ARRAY_BUFFER,J);for(let At=0;At<W.locationSize;At++)C(W.location+At,_t/W.locationSize,ft,gt,Nt*vt,(de+_t/W.locationSize*At)*vt,Tt)}else{if(Q.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)f(W.location+pt,Q.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let pt=0;pt<W.locationSize;pt++)g(W.location+pt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let pt=0;pt<W.locationSize;pt++)C(W.location+pt,_t/W.locationSize,ft,gt,_t*vt,_t/W.locationSize*pt*vt,Tt)}}else if(V!==void 0){let gt=V[$];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(W.location,gt);break;case 3:i.vertexAttrib3fv(W.location,gt);break;case 4:i.vertexAttrib4fv(W.location,gt);break;default:i.vertexAttrib1fv(W.location,gt)}}}}b()}function A(){D();for(let N in n){let B=n[N];for(let I in B){let z=B[I];for(let H in z){let Z=z[H];for(let V in Z)h(Z[V].object),delete Z[V];delete z[H]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let B=n[N.id];for(let I in B){let z=B[I];for(let H in z){let Z=z[H];for(let V in Z)h(Z[V].object),delete Z[V];delete z[H]}}delete n[N.id]}function d(N){for(let B in n){let I=n[B];for(let z in I){let H=I[z];if(H[N.id]===void 0)continue;let Z=H[N.id];for(let V in Z)h(Z[V].object),delete Z[V];delete H[N.id]}}}function M(N){for(let B in n){let I=n[B],z=N.isInstancedMesh===!0?N.id:0,H=I[z];if(H!==void 0){for(let Z in H){let V=H[Z];for(let $ in V)h(V[$].object),delete V[$];delete H[Z]}delete I[z],Object.keys(I).length===0&&delete n[B]}}}function D(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:d,initAttributes:y,enableAttribute:g,disableUnusedAttributes:b}}function em(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function nm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==mn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let M=d===pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==qe&&d!==Ye&&!M&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(It("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:b,maxVaryings:C,maxFragmentUniforms:T,maxSamples:A,samples:S}}function im(i){let t=this,e=null,n=0,s=!1,r=!1,a=new un,o=new Lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let p=m.length!==0||u||n!==0||s;return s=u,n=m.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){e=h(m,u,0)},this.setState=function(m,u,p){let _=m.clippingPlanes,y=m.clipIntersection,g=m.clipShadows,f=i.get(m);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,C=b*4,T=f.clippingState||null;l.value=T,T=h(_,u,C,p);for(let A=0;A!==C;++A)T[A]=e[A];f.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,u,p,_){let y=m!==null?m.length:0,g=null;if(y!==0){if(g=l.value,_!==!0||g===null){let f=p+y*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<f)&&(g=new Float32Array(f));for(let C=0,T=p;C!==y;++C,T+=4)a.copy(m[C]).applyMatrix4(b,o),a.normal.toArray(g,T),g[T+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var Ah=256,sm=3,rm=20,qh=256,Yh=16,am=3,om=new U,lm=new Xt,no=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new to(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=om}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(lm));let g=new es(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=m,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=_,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ah,$a(t))}_fromTexture(t,e){t.mapping===Wn||t.mapping===ai?this._setSize(t.image.length===0?Ah:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=eo(t,!1,!1),n=Math.log2(t)-sm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=eo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cm(),this._integrationMaterial=hm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Yh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-am)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(qh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=um());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function cm(){return as("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qh}u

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
	`)}function hm(){return as("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yh}},`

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
	`)}function um(){return as("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rm}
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
	`)}function dm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===ks||p===Vs)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let y=new Qs(_.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,_=p===ks||p===Vs,y=p===Wn||p===ai;if(_||y){let g=e.get(u),f=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new no(i)),g=_?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let b=u.image;return _&&b&&b.height>0||y&&b&&l(b)?(n===null&&(n=new no(i)),g=_?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,p){return p===ks?u.mapping=Wn:p===Vs&&(u.mapping=ai),u}function l(u){let p=0,_=6;for(let y=0;y<_;y++)u[y]!==void 0&&p++;return p===_}function c(u){let p=u.target;p.removeEventListener("dispose",c);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function fm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Mn("WebGLRenderer: "+n+" extension not supported."),s}}}function pm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(_){let y=_.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function m(_){let y=_.index,g=_.attributes.position,f=0;if(g===void 0)return;let b=y!==null?y.count:g.count-1,C=g.count>=65535?ws:As,T=new C(Math.ceil(b/3)*6,1),A=T.array;if(y!==null){let d=y.array;f=y.version;for(let M=0,D=0;M<b;M+=3){let R=d[M+0],N=d[M+1],B=d[M+2];A[D++]=R,A[D++]=N,A[D++]=N,A[D++]=B,A[D++]=B,A[D++]=R}}else{f=g.version;for(let d=0,M=0;d<b;d+=3){let D=d+0,R=d+1,N=d+2;A[M++]=D,A[M++]=R,A[M++]=R,A[M++]=N,A[M++]=N,A[M++]=D}}T.version=f;let S=r.get(_);S&&t.remove(S),r.set(_,T)}function u(_){let y=r.get(_);if(y){let g=_.index;g!==null&&y.version<g.version&&m(_)}else m(_);return r.get(_)}function p(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function mm(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,u){i.drawElements(n,u,r,m*a),e.update(u,n,1)}function c(m,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,m*a,p),e.update(u,n,p))}function h(m,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,p);let y=0;for(let g=0;g<p;g++)y+=u[g];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function gm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _m(i,t,e){let n=new WeakMap,s=new se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==m){let D=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],C=0;p===!0&&(C=1),_===!0&&(C=2),y===!0&&(C=3);let T=o.attributes.position.count*C,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let S=new Float32Array(T*A*4*m),d=new Ss(S,T,A,m);d.type=Ye,d.needsUpdate=!0;let M=C*4;for(let R=0;R<m;R++){let N=g[R],B=f[R],I=b[R],z=T*A*4*R;for(let H=0;H<N.count;H++){let Z=H*M;p===!0&&(s.fromBufferAttribute(N,H),S[z+Z+0]=s.x,S[z+Z+1]=s.y,S[z+Z+2]=s.z,S[z+Z+3]=0),_===!0&&(s.fromBufferAttribute(B,H),S[z+Z+4]=s.x,S[z+Z+5]=s.y,S[z+Z+6]=s.z,S[z+Z+7]=0),y===!0&&(s.fromBufferAttribute(I,H),S[z+Z+8]=s.x,S[z+Z+9]=s.y,S[z+Z+10]=s.z,S[z+Z+11]=I.itemSize===4?s.w:1)}}u={count:m,texture:d,size:new Wt(T,A)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function xm(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,m=c.geometry,u=t.get(c,m);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var vm={[tl]:"LINEAR_TONE_MAPPING",[el]:"REINHARD_TONE_MAPPING",[nl]:"CINEON_TONE_MAPPING",[il]:"ACES_FILMIC_TONE_MAPPING",[rl]:"AGX_TONE_MAPPING",[al]:"NEUTRAL_TONE_MAPPING",[sl]:"CUSTOM_TONE_MAPPING"};function ym(i,t,e,n,s,r){let a=new We(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new be;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let m=new Qr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new te(h,m),p=new ua(-1,1,1,-1,0,1),_=null,y=null,g=!1,f,b=null,C=[],T=!1,A=performance.now();this.setSize=function(S,d){a.setSize(S,d),o!==null&&o.setSize(S,d),l!==null&&l.setSize(S,d);for(let M=0;M<C.length;M++){let D=C[M];D.setSize&&D.setSize(S,d)}},this.setEffects=function(S){C=S,T=C.length>0&&C[0].isRenderPass===!0;let d=a.width,M=a.height;C.length>0&&o===null&&(o=new We(d,M,{type:pn,depthBuffer:!1,stencilBuffer:!1}),l=new We(d,M,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&C.some(R=>R.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Vn(d,M),r===!0&&(c.format=An,c.type=bi)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let R=0;R<C.length;R++){let N=C[R];N.setSize&&N.setSize(d,M),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,d){if(g||S.toneMapping===Tn&&C.length===0)return!1;if(b=d,d!==null){let M=d.width,D=d.height;(a.width!==M||a.height!==D)&&this.setSize(M,D)}return T===!1&&S.setRenderTarget(a),f=S.toneMapping,S.toneMapping=Tn,!0},this.hasRenderPass=function(){return T},this.end=function(S){S.toneMapping=f,g=!0;let d=performance.now(),M=(d-A)/1e3;A=d;let D=a,R=o;for(let N=0;N<C.length;N++){let B=C[N];B.enabled!==!1&&(B.render(S,R,D,M),B.needsSwap!==!1&&(D=R,R=R===o?l:o))}if(_!==S.outputColorSpace||y!==S.toneMapping){_=S.outputColorSpace,y=S.toneMapping,m.defines={},Vt.getTransfer(_)===Jt&&(m.defines.SRGB_TRANSFER="");let N=vm[y];N&&(m.defines[N]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(b),S.render(u,p),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var Jh=new Ue,Zh=new Vn(1,1),Kh=new Ns(1),$h=new Ss,Qh=new Jr,jh=new Ds,wh=[],Rh=[],Ch=new Float32Array(16),Ph=new Float32Array(9),Ih=new Float32Array(4);function os(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wh[s];if(r===void 0&&(r=new Float32Array(s),wh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function so(i,t){let e=Rh[t];e===void 0&&(e=new Int32Array(t),Rh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2fv(this.addr,t),ve(e,t)}}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;i.uniform3fv(this.addr,t),ve(e,t)}}function Em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4fv(this.addr,t),ve(e,t)}}function Tm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Ih.set(n),i.uniformMatrix2fv(this.addr,!1,Ih),ve(e,n)}}function Am(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Ph.set(n),i.uniformMatrix3fv(this.addr,!1,Ph),ve(e,n)}}function wm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Ch.set(n),i.uniformMatrix4fv(this.addr,!1,Ch),ve(e,n)}}function Rm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2iv(this.addr,t),ve(e,t)}}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3iv(this.addr,t),ve(e,t)}}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4iv(this.addr,t),ve(e,t)}}function Lm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2uiv(this.addr,t),ve(e,t)}}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3uiv(this.addr,t),ve(e,t)}}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4uiv(this.addr,t),ve(e,t)}}function ro(i){return i.version===0&&(i.compareFunction=xl,i.needsUpdate=!0),i}function Fm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ro(Zh):r=Jh,e.setTexture2D(t||r,s)}function Om(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qh,s)}function Bm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ro(Kh):r=jh,e.setTextureCube(t||r,s)}function zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$h,s)}function Gm(i){switch(i){case 5126:return Mm;case 35664:return Sm;case 35665:return bm;case 35666:return Em;case 35674:return Tm;case 35675:return Am;case 35676:return wm;case 5124:case 35670:return Rm;case 35667:case 35671:return Cm;case 35668:case 35672:return Pm;case 35669:case 35673:return Im;case 5125:return Lm;case 36294:return Dm;case 36295:return Nm;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return Bm;case 36289:case 36303:case 36311:case 36292:return zm}}function km(i,t){i.uniform1fv(this.addr,t)}function Vm(i,t){let e=os(t,this.size,2);i.uniform2fv(this.addr,e)}function Hm(i,t){let e=os(t,this.size,3);i.uniform3fv(this.addr,e)}function Wm(i,t){let e=os(t,this.size,4);i.uniform4fv(this.addr,e)}function Xm(i,t){let e=os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function qm(i,t){let e=os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ym(i,t){let e=os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Jm(i,t){i.uniform1iv(this.addr,t)}function Zm(i,t){i.uniform2iv(this.addr,t)}function Km(i,t){i.uniform3iv(this.addr,t)}function $m(i,t){i.uniform4iv(this.addr,t)}function Qm(i,t){i.uniform1uiv(this.addr,t)}function jm(i,t){i.uniform2uiv(this.addr,t)}function tg(i,t){i.uniform3uiv(this.addr,t)}function eg(i,t){i.uniform4uiv(this.addr,t)}function ng(i,t,e){let n=this.cache,s=t.length,r=so(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ro(Zh):a=Jh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ig(i,t,e){let n=this.cache,s=t.length,r=so(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Qh,r[a])}function sg(i,t,e){let n=this.cache,s=t.length,r=so(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ro(Kh):a=jh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function rg(i,t,e){let n=this.cache,s=t.length,r=so(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$h,r[a])}function ag(i){switch(i){case 5126:return km;case 35664:return Vm;case 35665:return Hm;case 35666:return Wm;case 35674:return Xm;case 35675:return qm;case 35676:return Ym;case 5124:case 35670:return Jm;case 35667:case 35671:return Zm;case 35668:case 35672:return Km;case 35669:case 35673:return $m;case 5125:return Qm;case 36294:return jm;case 36295:return tg;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}var Cl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gm(e.type)}},Pl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ag(e.type)}},Il=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Al=/(\w+)(\])?(\[|\.)?/g;function Lh(i,t){i.seq.push(t),i.map[t.id]=t}function og(i,t,e){let n=i.name,s=n.length;for(Al.lastIndex=0;;){let r=Al.exec(n),a=Al.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Lh(e,c===void 0?new Cl(o,i,t):new Pl(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new Il(o),Lh(e,m)),e=m}}}var rs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);og(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Dh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var lg=37297,cg=0;function hg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Nh=new Lt;function ug(i){Vt._getMatrix(Nh,Vt.workingColorSpace,i);let t=`mat3( ${Nh.elements.map(e=>e.toFixed(4))} )`;switch(Vt.getTransfer(i)){case ys:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Uh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+hg(i.getShaderSource(t),o)}else return r}function dg(i,t){let e=ug(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fg={[tl]:"Linear",[el]:"Reinhard",[nl]:"Cineon",[il]:"ACESFilmic",[rl]:"AgX",[al]:"Neutral",[sl]:"Custom"};function pg(i,t){let e=fg[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ja=new U;function mg(){Vt.getLuminanceCoefficients(ja);let i=ja.x.toFixed(4),t=ja.y.toFixed(4),e=ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function _g(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function $s(i){return i!==""}function Fh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Oh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(i){return i.replace(vg,yg)}function yg(i,t){let e=Ot[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ll(e)}var Mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bh(i){return i.replace(Mg,Sg)}function Sg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var bg={[zs]:"SHADOWMAP_TYPE_PCF",[ns]:"SHADOWMAP_TYPE_VSM"};function Eg(i){return bg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tg={[ai]:"ENVMAP_MODE_REFRACTION"};function Ag(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wg={[jo]:"ENVMAP_BLENDING_MULTIPLY",[ih]:"ENVMAP_BLENDING_MIX",[sh]:"ENVMAP_BLENDING_ADD"};function Rg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wg[i.combine]||"ENVMAP_BLENDING_NONE"}function Cg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Eg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ag(e),m=Rg(e),u=gg(e),p=_g(r),_=s.createProgram(),y,g,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter($s).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter($s).join(`
`),g.length>0&&(g+=`
`)):(y=[zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),g=[zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Tn?"#define TONE_MAPPING":"",e.toneMapping!==Tn?Ot.tonemapping_pars_fragment:"",e.toneMapping!==Tn?pg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,dg("linearToOutputTexel",e.outputColorSpace),mg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($s).join(`
`)),a=Ll(a),a=Fh(a,e),a=Oh(a,e),o=Ll(o),o=Fh(o,e),o=Oh(o,e),a=Bh(a),o=Bh(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=f+y+a,C=f+g+o,T=Dh(s,s.VERTEX_SHADER,b),A=Dh(s,s.FRAGMENT_SHADER,C);s.attachShader(_,T),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(T)||"",I=s.getShaderInfoLog(A)||"",z=N.trim(),H=B.trim(),Z=I.trim(),V=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,A);else{let W=Uh(s,T,"vertex"),Q=Uh(s,A,"fragment");Ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+W+`
`+Q)}else z!==""?It("WebGLProgram: Program Info Log:",z):(H===""||Z==="")&&($=!1);$&&(R.diagnostics={runnable:V,programLog:z,vertexShader:{log:H,prefix:y},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(T),s.deleteShader(A),d=new rs(s,_),M=xg(s,_)}let d;this.getUniforms=function(){return d===void 0&&S(this),d};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,lg)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=A,this}var Pg=0,Dl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nl(t),e.set(t,n)),n}},Nl=class{constructor(t){this.id=Pg++,this.code=t,this.usedTimes=0}};function Ig(i){return i===oi||i===Ys||i===Js}function Lg(i,t,e,n,s,r){let a=new bs,o=new Dl,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,M,D,R,N,B){let I=R.fog,z=N.geometry,H=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?R.environment:null,Z=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,V=t.get(d.envMap||H,Z),$=u[d.type],W=n.precision;d.precision!==null&&(W=n.getMaxPrecision(d.precision),W!==d.precision&&It("WebGLProgram.getParameters:",d.precision,"not supported, using",W,"instead."));let Q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,gt=Q!==void 0?Q.length:0,_t=0;z.morphAttributes.position!==void 0&&(_t=1),z.morphAttributes.normal!==void 0&&(_t=2),z.morphAttributes.color!==void 0&&(_t=3);let zt,J,ft,vt;if($){let ut=Rn[$];zt=ut.vertexShader,J=ut.fragmentShader}else{zt=d.vertexShader,J=d.fragmentShader;let ut=o.getVertexShaderStage(d),Ft=o.getFragmentShaderStage(d);o.update(d,ut,Ft),ft=ut.id,vt=Ft.id}let Tt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Nt=N.isInstancedMesh===!0,de=N.isBatchedMesh===!0,At=!!d.map,Zt=!!d.matcap,re=!!V,Gt=re&&V.isPMREMTexture===!0,Me=!!d.aoMap,he=!!d.lightMap,Ze=!!d.bumpMap&&d.wireframe===!1,ae=!!d.normalMap,sn=!!d.displacementMap,Se=!!d.emissiveMap,Ge=!!d.metalnessMap,Ke=!!d.roughnessMap,$e=d.anisotropy>0,L=d.clearcoat>0,Qe=d.diffuseRoughness>0,oe=d.dispersion>0,le=d.retroreflectivity>0,rt=d.iridescence>0,me=d.sheen>0,wt=d.transmission>0,Dt=$e&&!!d.anisotropyMap,E=L&&!!d.clearcoatMap,x=L&&!!d.clearcoatNormalMap,F=L&&!!d.clearcoatRoughnessMap,j=Qe&&!!d.diffuseRoughnessMap,K=rt&&!!d.iridescenceMap,it=rt&&!!d.iridescenceThicknessMap,at=me&&!!d.sheenColorMap,q=me&&!!d.sheenRoughnessMap,Y=!!d.specularMap,st=!!d.specularColorMap,xt=!!d.specularIntensityMap,w=wt&&!!d.transmissionMap,X=wt&&!!d.thicknessMap,tt=!!d.gradientMap,nt=!!d.alphaMap,ct=d.alphaTest>0,ht=!!d.alphaHash,Rt=!!d.extensions,et=Tn;d.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(et=i.toneMapping);let Ut=Gt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,bt={shaderID:$,shaderType:d.type,shaderName:d.name,vertexShader:zt,fragmentShader:J,defines:d.defines,customVertexShaderID:ft,customFragmentShaderID:vt,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:W,batching:de,batchingColor:de&&N._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&N.instanceColor!==null,instancingMorph:Nt&&N.morphTexture!==null,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:Vt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:At,matcap:Zt,envMap:re,envMapMode:re&&V.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Ut.length-1:null,envMapSize:Gt?Ut[0].width:null,aoMap:Me,lightMap:he,bumpMap:Ze,normalMap:ae,displacementMap:sn,emissiveMap:Se,normalMapObjectSpace:ae&&d.normalMapType===oh,normalMapTangentSpace:ae&&d.normalMapType===ml,packedNormalMap:ae&&d.normalMapType===ml&&Ig(d.normalMap.format),metalnessMap:Ge,roughnessMap:Ke,anisotropy:$e,anisotropyMap:Dt,clearcoat:L,clearcoatMap:E,clearcoatNormalMap:x,clearcoatRoughnessMap:F,diffuseRoughness:Qe,diffuseRoughnessMap:j,dispersion:oe,retroreflection:le,iridescence:rt,iridescenceMap:K,iridescenceThicknessMap:it,sheen:me,sheenColorMap:at,sheenRoughnessMap:q,specularMap:Y,specularColorMap:st,specularIntensityMap:xt,transmission:wt,transmissionMap:w,thicknessMap:X,gradientMap:tt,opaque:d.transparent===!1&&d.blending===is&&d.alphaToCoverage===!1,alphaMap:nt,alphaTest:ct,alphaHash:ht,combine:d.combine,mapUv:At&&p(d.map.channel),aoMapUv:Me&&p(d.aoMap.channel),lightMapUv:he&&p(d.lightMap.channel),bumpMapUv:Ze&&p(d.bumpMap.channel),normalMapUv:ae&&p(d.normalMap.channel),displacementMapUv:sn&&p(d.displacementMap.channel),emissiveMapUv:Se&&p(d.emissiveMap.channel),metalnessMapUv:Ge&&p(d.metalnessMap.channel),roughnessMapUv:Ke&&p(d.roughnessMap.channel),anisotropyMapUv:Dt&&p(d.anisotropyMap.channel),clearcoatMapUv:E&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:it&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:at&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:q&&p(d.sheenRoughnessMap.channel),specularMapUv:Y&&p(d.specularMap.channel),specularColorMapUv:st&&p(d.specularColorMap.channel),specularIntensityMapUv:xt&&p(d.specularIntensityMap.channel),transmissionMapUv:w&&p(d.transmissionMap.channel),thicknessMapUv:X&&p(d.thicknessMap.channel),alphaMapUv:nt&&p(d.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ae||$e),vertexNormals:!!z.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(At||nt),fog:!!I,useFog:d.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||z.attributes.normal===void 0&&ae===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:_t,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:At&&d.map.isVideoTexture===!0&&Vt.getTransfer(d.map.colorSpace)===Jt,decodeVideoTextureEmissive:Se&&d.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(d.emissiveMap.colorSpace)===Jt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Fe,flipSided:d.side===Ee,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Rt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&d.extensions.multiDraw===!0||de)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function y(d){let M=[];if(d.shaderID?M.push(d.shaderID):(M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID)),d.defines!==void 0)for(let D in d.defines)M.push(D),M.push(d.defines[D]);return d.isRawShaderMaterial===!1&&(g(M,d),f(M,d)),M.push(d.customProgramCacheKey),M.join()}function g(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapPMREM),d.push(M.envMapMaxLod),d.push(M.envMapSize),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.diffuseRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbeGrids),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function f(d,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function b(d){let M=u[d.type],D;if(M){let R=Rn[M];D=yh.clone(R.uniforms)}else D=d.uniforms;return D}function C(d,M){let D=h.get(M);return D!==void 0?++D.usedTimes:(D=new Cg(i,M,d,s),c.push(D),h.set(M,D)),D}function T(d){if(--d.usedTimes===0){let M=c.indexOf(d);c[M]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function A(d){o.remove(d)}function S(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:b,acquireProgram:C,releaseProgram:T,releaseShaderCache:A,programs:c,dispose:S}}function Dg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ng(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Gh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,_,y,g,f){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:p,material:_,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:f},i[t]=b):(b.id=u.id,b.object=u,b.geometry=p,b.material=_,b.materialVariant=a(u),b.groupOrder=y,b.renderOrder=u.renderOrder,b.z=g,b.group=f),t++,b}function l(u,p,_,y,g,f,b){b.reversedDepth===!0&&(g=-g);let C=o(u,p,_,y,g,f);_.transmission>0?n.push(C):_.transparent===!0?s.push(C):e.push(C)}function c(u,p,_,y,g,f){let b=o(u,p,_,y,g,f);_.transmission>0?n.unshift(b):_.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,p){e.length>1&&e.sort(u||Ng),n.length>1&&n.sort(p||Gh),s.length>1&&s.sort(p||Gh)}function m(){for(let u=t,p=i.length;u<p;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function Ug(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new kh,i.set(n,[a])):s>=r.length?(a=new kh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Xt};break;case"SpotLight":e={position:new U,direction:new U,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Og(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Bg=0;function zg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gg(i){let t=new Fg,e=Og(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Kt,a=new Kt;function o(c){let h=0,m=0,u=0,p=0,_=0,y=0,g=0,f=0,b=0,C=0,T=0,A=0,S=0,d=0,M=0,D=0;c.sort(zg);for(let N=0,B=c.length;N<B;N++){let I=c[N],z=I.color,H=I.intensity,Z=I.distance,V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===oi?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=z.r*H,m+=z.g*H,u+=z.b*H;else if(I.isSunLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,Q=e.get(I);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=Q,n.sunShadowMap[_]=V;let gt=W.getViewportCount();for(let _t=0;_t<gt;_t++)n.sunShadowMatrix[y+_t]=W.getMatrix(_t),n.sunShadowCascade[y+_t]=W._cascadeData[_t];y+=gt,_++}n.sun[p]=$,p++}else if(I.isDirectionalLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,Q=e.get(I);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=I.shadow.matrix,A++}n.directional[g]=$,g++}else if(I.isSpotLight){let $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(z).multiplyScalar(H),$.distance=Z,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[b]=$;let W=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,W.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[b]=W.matrix,I.castShadow){let Q=e.get(I);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[b]=Q,n.spotShadowMap[b]=V,d++}b++}else if(I.isRectAreaLight){let $=t.get(I);$.color.copy(z).multiplyScalar(H),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[C]=$,C++}else if(I.isPointLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let W=I.shadow,Q=e.get(I);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[f]=Q,n.pointShadowMap[f]=V,n.pointShadowMatrix[f]=I.shadow.matrix,S++}n.point[f]=$,f++}else if(I.isHemisphereLight){let $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(H),$.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[T]=$,T++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=u;let R=n.hash;(R.sunLength!==p||R.directionalLength!==g||R.pointLength!==f||R.spotLength!==b||R.rectAreaLength!==C||R.hemiLength!==T||R.numSunShadows!==_||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==d||R.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=g,n.spot.length=b,n.rectArea.length=C,n.point.length=f,n.hemi.length=T,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+M-D,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=D,R.sunLength=p,R.directionalLength=g,R.pointLength=f,R.spotLength=b,R.rectAreaLength=C,R.hemiLength=T,R.numSunShadows=_,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=d,R.numSpotMaps=M,n.version=Bg++)}function l(c,h){let m=0,u=0,p=0,_=0,y=0,g=0,f=h.matrixWorldInverse;for(let b=0,C=c.length;b<C;b++){let T=c[b];if(T.isSunLight){let A=n.sun[m];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(f),m++}else if(T.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),u++}else if(T.isSpotLight){let A=n.spot[_];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),_++}else if(T.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(f),a.identity(),r.copy(T.matrixWorld),r.premultiply(f),a.extractRotation(r),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(f),p++}else if(T.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:n}}function Vh(i){let t=new Gg(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function l(){t.setup(e),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function kg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Vh(i),t.set(s,[o])):r>=a.length?(o=new Vh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hg=`uniform sampler2D shadow_pass;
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
}`,Wg=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Xg=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Hh=new Kt,Ks=new U,wl=new U;function qg(i,t,e){let n=new vi,s=new Wt,r=new Wt,a=new se,o=new jr,l=new ta,c={},h=e.maxTextureSize,m={[ri]:Ee,[Ee]:ri,[Fe]:Fe},u=new _e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:Vg,fragmentShader:Hg}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let _=new be;_.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new te(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zs;let f=this.type;this.render=function(S,d,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Bc&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zs);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),B=i.state;B.setBlending(yi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let I=f!==this.type;I&&d.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(H=>H.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,H=S.length;z<H;z++){let Z=S[z],V=Z.shadow;if(V===void 0){It("WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let $=V.getFrameExtents();s.multiply($),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,V.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||I===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ns){if(Z.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new We(s.x,s.y,{format:oi,type:pn,minFilter:Ne,magFilter:Ne,generateMipmaps:!1}),V.map.texture.name=Z.name+".shadowMap",V.map.depthTexture=new Vn(s.x,s.y,Ye),V.map.depthTexture.name=Z.name+".shadowMapDepth",V.map.depthTexture.format=Sn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ce,V.map.depthTexture.magFilter=ce}else Z.isPointLight?(V.map=new Qs(s.x),V.map.depthTexture=new Ns(s.x,fn)):(V.map=new We(s.x,s.y),V.map.depthTexture=new Vn(s.x,s.y,fn)),V.map.depthTexture.name=Z.name+".shadowMap",V.map.depthTexture.format=Sn,this.type===zs?(V.map.depthTexture.compareFunction=W?_l:gl,V.map.depthTexture.minFilter=Ne,V.map.depthTexture.magFilter=Ne):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ce,V.map.depthTexture.magFilter=ce);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Z.isPointLight!==!0&&V.updateMatrices(Z,M);let gt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let _t=0;_t<Q;_t++){let zt=V.getCamera(_t);if(Z.isPointLight){let J=V.camera,ft=V.matrix,vt=Z.distance||J.far;vt!==J.far&&(J.far=vt,J.updateProjectionMatrix()),Ks.setFromMatrixPosition(Z.matrixWorld),J.position.copy(Ks),wl.copy(J.position),wl.add(Wg[_t]),J.up.copy(Xg[_t]),J.lookAt(wl),J.updateMatrixWorld(),ft.makeTranslation(-Ks.x,-Ks.y,-Ks.z),Hh.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Hh,J.coordinateSystem,J.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(V.map),i.clear());let J=V.getViewport(_t);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),B.viewport(a)}n=V.getFrustum(_t),T(d,M,zt,Z,gt,this.type)}V.isPointLightShadow!==!0&&this.type===ns&&b(V,M),V.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(D,R,N)};function b(S,d){let M=t.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new We(s.x,s.y,{format:oi,type:pn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(d,null,M,u,y,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(d,null,M,p,y,null)}function C(S,d,M,D){let R=null,N=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let B=R.uuid,I=d.uuid,z=c[B];z===void 0&&(z={},c[B]=z);let H=z[I];H===void 0&&(H=R.clone(),z[I]=H,d.addEventListener("dispose",A)),R=H}if(R.visible=d.visible,R.wireframe=d.wireframe,D===ns?R.side=d.shadowSide!==null?d.shadowSide:d.side:R.side=d.shadowSide!==null?d.shadowSide:m[d.side],R.alphaMap=d.alphaMap,R.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,R.map=d.map,R.clipShadows=d.clipShadows,R.clippingPlanes=d.clippingPlanes,R.clipIntersection=d.clipIntersection,R.displacementMap=d.displacementMap,R.displacementScale=d.displacementScale,R.displacementBias=d.displacementBias,R.wireframeLinewidth=d.wireframeLinewidth,R.linewidth=d.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=i.properties.get(R);B.light=M}return R}function T(S,d,M,D,R,N){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===ns)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let z=t.update(S),H=S.material;if(Array.isArray(H)){let Z=z.groups;for(let V=0,$=Z.length;V<$;V++){let W=Z[V],Q=H[W.materialIndex];if(Q&&Q.visible){let gt=C(S,Q,D,N);S.onBeforeShadow(i,S,d,M,z,gt,W),i.renderBufferDirect(M,null,z,gt,S,W),S.onAfterShadow(i,S,d,M,z,gt,W)}}}else if(H.visible){let Z=C(S,H,D,N);S.onBeforeShadow(i,S,d,M,z,Z,null),i.renderBufferDirect(M,null,z,Z,S,null),S.onAfterShadow(i,S,d,M,z,Z,null)}}let I=S.children;for(let z=0,H=I.length;z<H;z++)T(I[z],d,M,D,R,N)}function A(S){S.target.removeEventListener("dispose",A);for(let M in c){let D=c[M],R=S.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function Yg(i,t){function e(){let w=!1,X=new se,tt=null,nt=new se(0,0,0,0);return{setMask:function(ct){tt!==ct&&!w&&(i.colorMask(ct,ct,ct,ct),tt=ct)},setLocked:function(ct){w=ct},setClear:function(ct,ht,Rt,et,Ut){Ut===!0&&(ct*=et,ht*=et,Rt*=et),X.set(ct,ht,Rt,et),nt.equals(X)===!1&&(i.clearColor(ct,ht,Rt,et),nt.copy(X))},reset:function(){w=!1,tt=null,nt.set(-1,0,0,0)}}}function n(){let w=!1,X=!1,tt=null,nt=null,ct=null;return{setReversed:function(ht){if(X!==ht){let Rt=t.get("EXT_clip_control");ht?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),X=ht;let et=ct;ct=null,this.setClear(et)}},getReversed:function(){return X},setTest:function(ht){ht?pt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(ht){tt!==ht&&!w&&(i.depthMask(ht),tt=ht)},setFunc:function(ht){if(X&&(ht=xh[ht]),nt!==ht){switch(ht){case Fr:i.depthFunc(i.NEVER);break;case Or:i.depthFunc(i.ALWAYS);break;case Br:i.depthFunc(i.LESS);break;case Xi:i.depthFunc(i.LEQUAL);break;case zr:i.depthFunc(i.EQUAL);break;case Gr:i.depthFunc(i.GEQUAL);break;case kr:i.depthFunc(i.GREATER);break;case Vr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=ht}},setLocked:function(ht){w=ht},setClear:function(ht){ct!==ht&&(ct=ht,X&&(ht=1-ht),i.clearDepth(ht))},reset:function(){w=!1,tt=null,nt=null,ct=null,X=!1}}}function s(){let w=!1,X=null,tt=null,nt=null,ct=null,ht=null,Rt=null,et=null,Ut=null;return{setTest:function(bt){w||(bt?pt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(bt){X!==bt&&!w&&(i.stencilMask(bt),X=bt)},setFunc:function(bt,ut,Ft){(tt!==bt||nt!==ut||ct!==Ft)&&(i.stencilFunc(bt,ut,Ft),tt=bt,nt=ut,ct=Ft)},setOp:function(bt,ut,Ft){(ht!==bt||Rt!==ut||et!==Ft)&&(i.stencilOp(bt,ut,Ft),ht=bt,Rt=ut,et=Ft)},setLocked:function(bt){w=bt},setClear:function(bt){Ut!==bt&&(i.clearStencil(bt),Ut=bt)},reset:function(){w=!1,X=null,tt=null,nt=null,ct=null,ht=null,Rt=null,et=null,Ut=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},m={},u={},p=new WeakMap,_=[],y=null,g=!1,f=null,b=null,C=null,T=null,A=null,S=null,d=null,M=new Xt(0,0,0),D=0,R=!1,N=null,B=null,I=null,z=null,H=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,$=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=$>=2);let Q=null,gt={},_t=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),J=new se().fromArray(_t),ft=new se().fromArray(zt);function vt(w,X,tt,nt){let ct=new Uint8Array(4),ht=i.createTexture();i.bindTexture(w,ht),i.texParameteri(w,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(w,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<tt;Rt++)w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(X+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ht}let Tt={};Tt[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(Xi),ae(!1),sn(Jo),pt(i.CULL_FACE),he(yi);function pt(w){h[w]!==!0&&(i.enable(w),h[w]=!0)}function Nt(w){h[w]!==!1&&(i.disable(w),h[w]=!1)}function de(w,X){return w===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===X&&u[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),u[i.DRAW_FRAMEBUFFER]=X,u[i.READ_FRAMEBUFFER]=X,!0):u[w]===X?!1:(i.bindFramebuffer(w,X),u[w]=X,!0)}function At(w){return w===i.FRAMEBUFFER&&(w=i.DRAW_FRAMEBUFFER),u[w]||null}function Zt(w,X){let tt=_,nt=!1;if(w){tt=p.get(X),tt===void 0&&(tt=[],p.set(X,tt));let ct=w.textures;if(tt.length!==ct.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Rt=ct.length;ht<Rt;ht++)tt[ht]=i.COLOR_ATTACHMENT0+ht;tt.length=ct.length,nt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,nt=!0);nt&&i.drawBuffers(tt)}function re(w){return y!==w?(i.useProgram(w),y=w,!0):!1}let Gt={[Mi]:i.FUNC_ADD,[Gc]:i.FUNC_SUBTRACT,[kc]:i.FUNC_REVERSE_SUBTRACT};Gt[Vc]=i.MIN,Gt[Hc]=i.MAX;let Me={[Wc]:i.ZERO,[Xc]:i.ONE,[qc]:i.SRC_COLOR,[$o]:i.SRC_ALPHA,[Qc]:i.SRC_ALPHA_SATURATE,[Kc]:i.DST_COLOR,[Jc]:i.DST_ALPHA,[Yc]:i.ONE_MINUS_SRC_COLOR,[Qo]:i.ONE_MINUS_SRC_ALPHA,[$c]:i.ONE_MINUS_DST_COLOR,[Zc]:i.ONE_MINUS_DST_ALPHA,[jc]:i.CONSTANT_COLOR,[th]:i.ONE_MINUS_CONSTANT_COLOR,[eh]:i.CONSTANT_ALPHA,[nh]:i.ONE_MINUS_CONSTANT_ALPHA};function he(w,X,tt,nt,ct,ht,Rt,et,Ut,bt){if(w===yi){g===!0&&(Nt(i.BLEND),g=!1);return}if(g===!1&&(pt(i.BLEND),g=!0),w!==zc){if(w!==f||bt!==R){if((b!==Mi||A!==Mi)&&(i.blendEquation(i.FUNC_ADD),b=Mi,A=Mi),bt)switch(w){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gs:i.blendFunc(i.ONE,i.ONE);break;case Zo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ko:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ct("WebGLState: Invalid blending: ",w);break}else switch(w){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zo:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ko:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",w);break}C=null,T=null,S=null,d=null,M.set(0,0,0),D=0,f=w,R=bt}return}ct=ct||X,ht=ht||tt,Rt=Rt||nt,(X!==b||ct!==A)&&(i.blendEquationSeparate(Gt[X],Gt[ct]),b=X,A=ct),(tt!==C||nt!==T||ht!==S||Rt!==d)&&(i.blendFuncSeparate(Me[tt],Me[nt],Me[ht],Me[Rt]),C=tt,T=nt,S=ht,d=Rt),(et.equals(M)===!1||Ut!==D)&&(i.blendColor(et.r,et.g,et.b,Ut),M.copy(et),D=Ut),f=w,R=!1}function Ze(w,X){w.side===Fe?Nt(i.CULL_FACE):pt(i.CULL_FACE);let tt=w.side===Ee;X&&(tt=!tt),ae(tt),w.blending===is&&w.transparent===!1?he(yi):he(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),a.setFunc(w.depthFunc),a.setTest(w.depthTest),a.setMask(w.depthWrite),r.setMask(w.colorWrite);let nt=w.stencilWrite;o.setTest(nt),nt&&(o.setMask(w.stencilWriteMask),o.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),o.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),Ge(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(w){N!==w&&(w?i.frontFace(i.CW):i.frontFace(i.CCW),N=w)}function sn(w){w!==Fc?(pt(i.CULL_FACE),w!==B&&(w===Jo?i.cullFace(i.BACK):w===Oc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),B=w}function Se(w){w!==I&&(V&&i.lineWidth(w),I=w)}function Ge(w,X,tt){w?(pt(i.POLYGON_OFFSET_FILL),(z!==X||H!==tt)&&(z=X,H=tt,a.getReversed()&&(X=-X,tt=-tt),i.polygonOffset(X,tt))):Nt(i.POLYGON_OFFSET_FILL)}function Ke(w){w?pt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function $e(w){w===void 0&&(w=i.TEXTURE0+Z-1),Q!==w&&(i.activeTexture(w),Q=w)}function L(w,X,tt){tt===void 0&&(Q===null?tt=i.TEXTURE0+Z-1:tt=Q);let nt=gt[tt];nt===void 0&&(nt={type:void 0,texture:void 0},gt[tt]=nt),(nt.type!==w||nt.texture!==X)&&(Q!==tt&&(i.activeTexture(tt),Q=tt),i.bindTexture(w,X||Tt[w]),nt.type=w,nt.texture=X)}function Qe(){let w=gt[Q];w!==void 0&&w.type!==void 0&&(i.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(w){Ct("WebGLState:",w)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(w){Ct("WebGLState:",w)}}function rt(){try{i.texSubImage2D(...arguments)}catch(w){Ct("WebGLState:",w)}}function me(){try{i.texSubImage3D(...arguments)}catch(w){Ct("WebGLState:",w)}}function wt(){try{i.compressedTexSubImage2D(...arguments)}catch(w){Ct("WebGLState:",w)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(w){Ct("WebGLState:",w)}}function E(){try{i.texStorage2D(...arguments)}catch(w){Ct("WebGLState:",w)}}function x(){try{i.texStorage3D(...arguments)}catch(w){Ct("WebGLState:",w)}}function F(){try{i.texImage2D(...arguments)}catch(w){Ct("WebGLState:",w)}}function j(){try{i.texImage3D(...arguments)}catch(w){Ct("WebGLState:",w)}}function K(w){return m[w]!==void 0?m[w]:i.getParameter(w)}function it(w,X){m[w]!==X&&(i.pixelStorei(w,X),m[w]=X)}function at(w){J.equals(w)===!1&&(i.scissor(w.x,w.y,w.z,w.w),J.copy(w))}function q(w){ft.equals(w)===!1&&(i.viewport(w.x,w.y,w.z,w.w),ft.copy(w))}function Y(w,X){let tt=c.get(X);tt===void 0&&(tt=new WeakMap,c.set(X,tt));let nt=tt.get(w);nt===void 0&&(nt=i.getUniformBlockIndex(X,w.name),i.uniformBlockBinding(X,nt,nt),tt.set(w,nt))}function st(w,X,tt){let ct=c.get(X).get(w);l[ct]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,tt),l[ct]=tt)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},Q=null,gt={},u={},l={},p=new WeakMap,_=[],y=null,g=!1,f=null,b=null,C=null,T=null,A=null,S=null,d=null,M=new Xt(0,0,0),D=0,R=!1,N=null,B=null,I=null,z=null,H=null,J.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Nt,bindFramebuffer:de,getBoundFramebuffer:At,drawBuffers:Zt,useProgram:re,setBlending:he,setMaterial:Ze,setFlipSided:ae,setCullFace:sn,setLineWidth:Se,setPolygonOffset:Ge,setScissorTest:Ke,activeTexture:$e,bindTexture:L,unbindTexture:Qe,compressedTexImage2D:oe,compressedTexImage3D:le,texImage2D:F,texImage3D:j,pixelStorei:it,getParameter:K,updateUBOMapping:Y,uniformBlockBinding:st,texStorage2D:E,texStorage3D:x,texSubImage2D:rt,texSubImage3D:me,compressedTexSubImage2D:wt,compressedTexSubImage3D:Dt,scissor:at,viewport:q,reset:xt}}function Jg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,h=new WeakMap,m=new Set,u,p=new WeakMap,_=new Set,y=new FinalizationRegistry(E=>_.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,x){return g?new OffscreenCanvas(E,x):Yi("canvas")}function b(E,x,F){let j=1,K=Dt(E);if((K.width>F||K.height>F)&&(j=F/Math.max(K.width,K.height)),j<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let it=Math.floor(j*K.width),at=Math.floor(j*K.height);u===void 0&&(u=f(it,at));let q=x?f(it,at):u;return q.width=it,q.height=at,q.getContext("2d").drawImage(E,0,0,it,at),It("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+it+"x"+at+")."),q}else return"data"in E&&It("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function C(E){return E.type===Ye&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function T(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,x,F,j,K,it=!1){if(E!==null){if(i[E]!==void 0)return i[E];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let at;j&&(at=t.get("EXT_texture_norm16"),at||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=x;if(x===i.RED&&(F===i.FLOAT&&(q=i.R32F),F===i.HALF_FLOAT&&(q=i.R16F),F===i.UNSIGNED_BYTE&&(q=i.R8),F===i.UNSIGNED_SHORT&&at&&(q=at.R16_EXT),F===i.SHORT&&at&&(q=at.R16_SNORM_EXT)),x===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.R8UI),F===i.UNSIGNED_SHORT&&(q=i.R16UI),F===i.UNSIGNED_INT&&(q=i.R32UI),F===i.BYTE&&(q=i.R8I),F===i.SHORT&&(q=i.R16I),F===i.INT&&(q=i.R32I)),x===i.RG&&(F===i.FLOAT&&(q=i.RG32F),F===i.HALF_FLOAT&&(q=i.RG16F),F===i.UNSIGNED_BYTE&&(q=i.RG8),F===i.UNSIGNED_SHORT&&at&&(q=at.RG16_EXT),F===i.SHORT&&at&&(q=at.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RG8UI),F===i.UNSIGNED_SHORT&&(q=i.RG16UI),F===i.UNSIGNED_INT&&(q=i.RG32UI),F===i.BYTE&&(q=i.RG8I),F===i.SHORT&&(q=i.RG16I),F===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(q=i.RGB16UI),F===i.UNSIGNED_INT&&(q=i.RGB32UI),F===i.BYTE&&(q=i.RGB8I),F===i.SHORT&&(q=i.RGB16I),F===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),F===i.UNSIGNED_INT&&(q=i.RGBA32UI),F===i.BYTE&&(q=i.RGBA8I),F===i.SHORT&&(q=i.RGBA16I),F===i.INT&&(q=i.RGBA32I)),x===i.RGB&&(F===i.UNSIGNED_SHORT&&at&&(q=at.RGB16_EXT),F===i.SHORT&&at&&(q=at.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),x===i.RGBA){let Y=it?ys:Vt.getTransfer(K);F===i.FLOAT&&(q=i.RGBA32F),F===i.HALF_FLOAT&&(q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(q=Y===Jt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&at&&(q=at.RGBA16_EXT),F===i.SHORT&&at&&(q=at.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function d(E,x){let F;return E?x===null||x===fn||x===bi?F=i.DEPTH24_STENCIL8:x===Ye?F=i.DEPTH32F_STENCIL8:x===ss&&(F=i.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===fn||x===bi?F=i.DEPTH_COMPONENT24:x===Ye?F=i.DEPTH_COMPONENT32F:x===ss&&(F=i.DEPTH_COMPONENT16),F}function M(E,x){return C(E)===!0||E.isFramebufferTexture&&E.minFilter!==ce&&E.minFilter!==Ne?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function D(E){let x=new WeakRef(E);n.get(E).__ref=x,_.add(x),y.register(E,x,x)}function R(E){let x=n.get(E).__ref;x!==void 0&&(_.delete(x),y.unregister(x))}function N(E){I(E.target)}function B(E){z(E.target)}function I(E){E.removeEventListener("dispose",N),R(E),Z(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&m.delete(E)}function z(E){E.removeEventListener("dispose",B),R(E),$(E)}function H(){for(let E of _){let x=E.deref();x!==void 0&&(x.isRenderTarget===!0?z(x):I(x))}_.clear(),m.clear()}function Z(E){let x=n.get(E);if(x.__webglInit===void 0)return;let F=E.source,j=p.get(F);if(j){let K=j[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&V(E),Object.keys(j).length===0&&p.delete(F)}n.remove(E)}function V(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let F=E.source,j=p.get(F);delete j[x.__cacheKey],a.memory.textures--}function $(E){let x=n.get(E);x.__depthDisposeCallback&&x.__depthDisposeCallback();let F=E.depthTexture;if(F&&F.renderTarget===E&&I(F),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let it=0;it<x.__webglFramebuffer[K].length;it++)i.deleteFramebuffer(x.__webglFramebuffer[K][it]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let j=E.textures;for(let K=0,it=j.length;K<it;K++){let at=n.get(j[K]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove(j[K])}n.remove(E)}let W=0;function Q(){W=0}function gt(){return W}function _t(E){W=E}function zt(){let E=W;return E>=s.maxTextures&&It("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,E}function J(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.mipmapsAutoUpdate),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function ft(E,x){let F=n.get(E);if(E.isVideoTexture&&me(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){let j=E.image;if(j===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{he(F,E,x);return}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+x)}function vt(E,x){let F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){he(F,E,x);return}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+x)}function Tt(E,x){let F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){he(F,E,x);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+x)}function pt(E,x){let F=n.get(E);if(E.version>0&&F.__version!==E.version){Ze(F,E,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+x)}let Nt={[qi]:i.REPEAT,[yn]:i.CLAMP_TO_EDGE,[Hr]:i.MIRRORED_REPEAT},de={[ce]:i.NEAREST,[fa]:i.NEAREST_MIPMAP_NEAREST,[ll]:i.NEAREST_MIPMAP_LINEAR,[Ne]:i.LINEAR,[rh]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},At={[ch]:i.NEVER,[xl]:i.ALWAYS,[hh]:i.LESS,[gl]:i.LEQUAL,[uh]:i.EQUAL,[_l]:i.GEQUAL,[dh]:i.GREATER,[fh]:i.NOTEQUAL};function Zt(E,x){let F=x.magFilter,j=x.minFilter;if(x.type===Ye&&x.format!==Sn&&x.format!==An&&t.has("OES_texture_float_linear")===!1&&((F!==ce||j!==ce&&j!==fa)&&Mn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=ce,j=j!==ce&&j!==Ne&&x.mipmaps.length>0?fa:ce),i.texParameteri(E,i.TEXTURE_WRAP_S,Nt[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Nt[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Nt[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,de[F]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,de[j]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,At[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ce||x.minFilter!==ll&&x.minFilter!==Si||x.type===Ye&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function re(E,x){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",N),D(x));let j=x.source,K=p.get(j);K===void 0&&(K={},p.set(j,K));let it=J(x);if(it!==E.__cacheKey){K[it]===void 0&&(K[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),K[it].usedTimes++;let at=K[E.__cacheKey];at!==void 0&&(K[E.__cacheKey].usedTimes--,at.usedTimes===0&&V(x)),E.__cacheKey=it,E.__webglTexture=K[it].texture}return F}function Gt(E,x,F){return Math.floor(Math.floor(E/F)/x)}function Me(E,x,F,j){let it=E.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,F,j,x.data);else{it.sort((xt,w)=>xt.start-w.start);let at=0;for(let xt=1;xt<it.length;xt++){let w=it[at],X=it[xt],tt=w.start+w.count,nt=Gt(X.start,x.width,4),ct=Gt(w.start,x.width,4);X.start<=tt+1&&nt===ct&&Gt(X.start+X.count-1,x.width,4)===nt?w.count=Math.max(w.count,X.start+X.count-w.start):(++at,it[at]=X)}it.length=at+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),Y=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let xt=0,w=it.length;xt<w;xt++){let X=it[xt],tt=Math.floor(X.start/4),nt=Math.ceil(X.count/4),ct=tt%x.width,ht=Math.floor(tt/x.width),Rt=nt,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(i.TEXTURE_2D,0,ct,ht,Rt,et,F,j,x.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function he(E,x,F){let j=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=i.TEXTURE_3D);let K=re(E,x),it=x.source;e.bindTexture(j,E.__webglTexture,i.TEXTURE0+F);let at=n.get(it);if(it.version!==at.__version||K===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let et=Vt.getPrimaries(Vt.workingColorSpace),Ut=x.colorSpace===Xn?null:Vt.getPrimaries(x.colorSpace),bt=x.colorSpace===Xn||et===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Y=b(x.image,!1,s.maxTextureSize);Y=wt(x,Y);let st=r.convert(x.format,x.colorSpace),xt=r.convert(x.type),w=S(x.internalFormat,st,xt,x.normalized,x.colorSpace,x.isVideoTexture);Zt(j,x);let X,tt=x.mipmaps,nt=x.isVideoTexture!==!0,ct=at.__version===void 0||K===!0,ht=it.dataReady,Rt=M(x,Y);if(x.isDepthTexture)w=d(x.format===An,x.type),ct&&(nt?e.texStorage2D(i.TEXTURE_2D,1,w,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,w,Y.width,Y.height,0,st,xt,null));else if(x.isDataTexture)if(tt.length>0){nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Rt,w,tt[0].width,tt[0].height);for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,xt,X.data):e.texImage2D(i.TEXTURE_2D,et,w,X.width,X.height,0,st,xt,X.data);x.generateMipmaps=!1}else nt?(ct&&e.texStorage2D(i.TEXTURE_2D,Rt,w,Y.width,Y.height),ht&&Me(x,Y,st,xt)):e.texImage2D(i.TEXTURE_2D,0,w,Y.width,Y.height,0,st,xt,Y.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){nt&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,w,tt[0].width,tt[0].height,Y.depth);for(let et=0,Ut=tt.length;et<Ut;et++)if(X=tt[et],x.format!==mn)if(st!==null)if(nt){if(ht)if(x.layerUpdates.size>0){let bt=Tl(X.width,X.height,x.format,x.type);for(let ut of x.layerUpdates){let Ft=X.data.subarray(ut*bt/X.data.BYTES_PER_ELEMENT,(ut+1)*bt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,ut,X.width,X.height,1,st,Ft)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,w,X.width,X.height,Y.depth,0,X.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,xt,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,w,X.width,X.height,Y.depth,0,st,xt,X.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Rt,w,tt[0].width,tt[0].height);for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],x.format!==mn?st!==null?nt?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,X.data):e.compressedTexImage2D(i.TEXTURE_2D,et,w,X.width,X.height,0,X.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,xt,X.data):e.texImage2D(i.TEXTURE_2D,et,w,X.width,X.height,0,st,xt,X.data)}else if(x.isDataArrayTexture)if(nt){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,w,Y.width,Y.height,Y.depth),ht)if(x.layerUpdates.size>0){let et=Tl(Y.width,Y.height,x.format,x.type);for(let Ut of x.layerUpdates){let bt=Y.data.subarray(Ut*et/Y.data.BYTES_PER_ELEMENT,(Ut+1)*et/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,Y.width,Y.height,1,st,xt,bt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,st,xt,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,w,Y.width,Y.height,Y.depth,0,st,xt,Y.data);else if(x.isData3DTexture)nt?(ct&&e.texStorage3D(i.TEXTURE_3D,Rt,w,Y.width,Y.height,Y.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,st,xt,Y.data)):e.texImage3D(i.TEXTURE_3D,0,w,Y.width,Y.height,Y.depth,0,st,xt,Y.data);else if(x.isFramebufferTexture){if(ct)if(nt)e.texStorage2D(i.TEXTURE_2D,Rt,w,Y.width,Y.height);else{let et=Y.width,Ut=Y.height;for(let bt=0;bt<Rt;bt++)e.texImage2D(i.TEXTURE_2D,bt,w,et,Ut,0,st,xt,null),et>>=1,Ut>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==et){et.appendChild(Y),m.add(x),et.onpaint=Ft=>{let fe=Ft.changedElements;for(let rn of m)fe.includes(rn.image)&&(rn.needsUpdate=!0)},et.requestPaint();return}let Ut;try{Ut=et.getElementImageDefaultSize(Y)}catch(Ft){if(Ft.name!=="InvalidStateError")throw Ft;et.requestPaint();return}let bt=Math.ceil(Ut.width),ut=Math.ceil(Ut.height);if(bt===0||ut===0)return;(ct||E.__width!==bt||E.__height!==ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,bt,ut,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=bt,E.__height=ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:bt,height:ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(nt&&ct){let et=Dt(tt[0]);e.texStorage2D(i.TEXTURE_2D,Rt,w,et.width,et.height)}for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,st,xt,X):e.texImage2D(i.TEXTURE_2D,et,w,st,xt,X);x.generateMipmaps=!1}else if(nt){if(ct){let et=Dt(Y);e.texStorage2D(i.TEXTURE_2D,Rt,w,et.width,et.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,xt,Y)}else e.texImage2D(i.TEXTURE_2D,0,w,st,xt,Y);C(x)&&x.mipmapsAutoUpdate===!0&&T(j),at.__version=it.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Ze(E,x,F){if(x.image.length!==6)return;let j=re(E,x),K=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);let it=n.get(K);if(K.version!==it.__version||j===!0){e.activeTexture(i.TEXTURE0+F);let at=Vt.getPrimaries(Vt.workingColorSpace),q=x.colorSpace===Xn?null:Vt.getPrimaries(x.colorSpace),Y=x.colorSpace===Xn||at===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let st=x.isCompressedTexture||x.image[0].isCompressedTexture,xt=x.image[0]&&x.image[0].isDataTexture,w=[];for(let ut=0;ut<6;ut++)!st&&!xt?w[ut]=b(x.image[ut],!0,s.maxCubemapSize):w[ut]=xt?x.image[ut].image:x.image[ut],w[ut]=wt(x,w[ut]);let X=w[0],tt=r.convert(x.format,x.colorSpace),nt=r.convert(x.type),ct=S(x.internalFormat,tt,nt,x.normalized,x.colorSpace),ht=x.isVideoTexture!==!0,Rt=it.__version===void 0||j===!0,et=K.dataReady,Ut=M(x,X);Zt(i.TEXTURE_CUBE_MAP,x);let bt;if(x.isDepthTexture){if(ct=d(x.format===An,x.type),Rt)if(ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,X.width,X.height);else for(let ut=0;ut<6;ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,X.width,X.height,0,tt,nt,null)}else if(st){ht&&Rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ct,X.width,X.height);for(let ut=0;ut<6;ut++){bt=w[ut].mipmaps;for(let Ft=0;Ft<bt.length;Ft++){let fe=bt[Ft];x.format!==mn?tt!==null?ht?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,0,0,fe.width,fe.height,tt,fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,ct,fe.width,fe.height,0,fe.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,0,0,fe.width,fe.height,tt,nt,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,ct,fe.width,fe.height,0,tt,nt,fe.data)}}}else{if(bt=x.mipmaps,ht&&Rt){bt.length>0&&Ut++;let ut=Dt(w[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ct,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(xt){ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,w[ut].width,w[ut].height,tt,nt,w[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,w[ut].width,w[ut].height,0,tt,nt,w[ut].data);for(let Ft=0;Ft<bt.length;Ft++){let rn=bt[Ft].image[ut].image;ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,0,0,rn.width,rn.height,tt,nt,rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,ct,rn.width,rn.height,0,tt,nt,rn.data)}}else{ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,tt,nt,w[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,tt,nt,w[ut]);for(let Ft=0;Ft<bt.length;Ft++){let fe=bt[Ft];ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,0,0,tt,nt,fe.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,ct,tt,nt,fe.image[ut])}}}C(x)&&x.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),it.__version=K.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function ae(E,x,F,j,K,it){let at=r.convert(F.format,F.colorSpace),q=r.convert(F.type),Y=S(F.internalFormat,at,q,F.normalized,F.colorSpace),st=n.get(x),xt=n.get(F);if(xt.__renderTarget=x,!st.__hasExternalTextures){let w=Math.max(1,x.width>>it),X=Math.max(1,x.height>>it);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,it,Y,w,X,x.depth,0,at,q,null):e.texImage2D(K,it,Y,w,X,0,at,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,K,xt.__webglTexture,0,le(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,K,xt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function sn(E,x,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let j=x.depthTexture,K=j&&j.isDepthTexture?j.type:null,it=d(x.stencilBuffer,K),at=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(x),it,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(x),it,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,it,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,E)}else{let j=x.textures;for(let K=0;K<j.length;K++){let it=j[K],at=r.convert(it.format,it.colorSpace),q=r.convert(it.type),Y=S(it.internalFormat,at,q,it.normalized,it.colorSpace);rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(x),Y,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(x),Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(E,x,F){let j=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(x.depthTexture);K.__renderTarget=x;let it=j?x.depthTexture.image[0]:x.depthTexture.image;(!K.__webglTexture||it.width!==x.width||it.height!==x.height)&&(it.width=x.width,it.height=x.height,x.depthTexture.needsUpdate=!0),j?pt(x.depthTexture,0):ft(x.depthTexture,0);let at=K.__webglTexture,q=le(x),Y=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,st=x.depthTexture.format===An?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Sn)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Y,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Y,at,0);else if(x.depthTexture.format===An)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Y,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Y,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(E){let x=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let j=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",K)};j.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=j}if(E.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let j=0;j<6;j++)Se(x.__webglFramebuffer[j],E,j);else E.texture.mipmaps.length>0?Se(x.__webglFramebuffer[0],E,0):Se(x.__webglFramebuffer,E,0);else if(F){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=i.createRenderbuffer(),sn(x.__webglDepthbuffer[j],E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,it)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),sn(x.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(E,x,F){let j=n.get(E);x!==void 0&&ae(j.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Ge(E)}function $e(E){let x=E.texture,F=n.get(E),j=n.get(x);E.addEventListener("dispose",B),D(E);let K=E.textures,it=E.isWebGLCubeRenderTarget===!0,at=K.length>1;if(at||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=x.version,a.memory.textures++),it){F.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps.length>0){F.__webglFramebuffer[q]=[];for(let Y=0;Y<x.mipmaps.length;Y++)F.__webglFramebuffer[q][Y]=i.createFramebuffer()}else F.__webglFramebuffer[q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){F.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)F.__webglFramebuffer[q]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(at)for(let q=0,Y=K.length;q<Y;q++){let st=n.get(K[q]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&rt(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let q=0;q<K.length;q++){let Y=K[q];F.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[q]);let st=r.convert(Y.format,Y.colorSpace),xt=r.convert(Y.type),w=S(Y.internalFormat,st,xt,Y.normalized,Y.colorSpace,E.isXRRenderTarget===!0),X=le(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,w,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,F.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),sn(F.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)ae(F.__webglFramebuffer[q][Y],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else ae(F.__webglFramebuffer[q],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);C(x)?T(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(at){for(let q=0,Y=K.length;q<Y;q++){let st=K[q],xt=n.get(st),w=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(w=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(w,xt.__webglTexture),Zt(w,st),ae(F.__webglFramebuffer,E,st,i.COLOR_ATTACHMENT0+q,w,0),C(st)&&T(w)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(q=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,j.__webglTexture),Zt(q,x),x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)ae(F.__webglFramebuffer[Y],E,x,i.COLOR_ATTACHMENT0,q,Y);else ae(F.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,q,0);C(x)?T(q):x.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Ge(E)}function L(E){let x=E.textures;for(let F=0,j=x.length;F<j;F++){let K=x[F];if(C(K)&&K.mipmapsAutoUpdate===!0){let it=A(E),at=n.get(K).__webglTexture;e.bindTexture(it,at),T(it),e.unbindTexture()}}}let Qe=[];function oe(E){if(E.samples>0){if(rt(E)===!1){let x=E.textures,F=E.width,j=E.height,K=i.COLOR_BUFFER_BIT,it=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(E),q=x.length>1;if(q)for(let st=0;st<x.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let st=0;st<x.length;st++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,F,j,0,0,F,j,K,i.NEAREST),l===!0&&(Qe.length=0,Qe.push(i.COLOR_ATTACHMENT0+st),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Qe.push(it),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let st=0;st<x.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function le(E){return Math.min(s.maxSamples,E.samples)}function rt(E){let x=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function me(E){let x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function wt(E,x){let F=E.colorSpace,j=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==xi&&F!==Xn&&(Vt.getTransfer(F)===Jt?(j!==mn||K!==qe)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",F)),x}function Dt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=Q,this.getTextureUnits=gt,this.setTextureUnits=_t,this.setTexture2D=ft,this.setTexture2DArray=vt,this.setTexture3D=Tt,this.setTextureCube=pt,this.rebindTextures=Ke,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=rt,this.dispose=H}function Zg(i,t){function e(n,s=Xn){let r,a=Vt.getTransfer(s);if(n===qe)return i.UNSIGNED_BYTE;if(n===ma)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cl)return i.BYTE;if(n===hl)return i.SHORT;if(n===ss)return i.UNSIGNED_SHORT;if(n===pa)return i.INT;if(n===fn)return i.UNSIGNED_INT;if(n===Ye)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===fl)return i.ALPHA;if(n===pl)return i.RGB;if(n===mn)return i.RGBA;if(n===Sn)return i.DEPTH_COMPONENT;if(n===An)return i.DEPTH_STENCIL;if(n===_a)return i.RED;if(n===xa)return i.RED_INTEGER;if(n===oi)return i.RG;if(n===va)return i.RG_INTEGER;if(n===ya)return i.RGBA_INTEGER;if(n===Hs||n===Ws||n===Xs||n===qs)if(a===Jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ma||n===Sa||n===ba||n===Ea)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ta||n===Aa||n===wa||n===Ra||n===Ca||n===Ys||n===Pa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ta||n===Aa)return a===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ra)return r.COMPRESSED_R11_EAC;if(n===Ca)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ys)return r.COMPRESSED_RG11_EAC;if(n===Pa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ia||n===La||n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===Ga||n===ka||n===Va||n===Ha||n===Wa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ia)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===La)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Da)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Na)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ua)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ba)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===za)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ga)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ka)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Va)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ha)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xa||n===qa||n===Ya)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xa)return a===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ja||n===Za||n===Js||n===Ka)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Js)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$g=`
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

}`,Ul=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Us(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _e({vertexShader:Kg,fragmentShader:$g,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fl=class extends bn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,u=null,p=null,_=null,y=typeof XRWebGLBinding<"u",g=new Ul,f={},b=e.getContextAttributes(),C=null,T=null,A=[],S=[],d=new Wt,M=null,D=null,R=new De;R.viewport=new se;let N=new De;N.viewport=new se;let B=[R,N],I=new da,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ft=A[J];return ft===void 0&&(ft=new Ki,A[J]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(J){let ft=A[J];return ft===void 0&&(ft=new Ki,A[J]=ft),ft.getGripSpace()},this.getHand=function(J){let ft=A[J];return ft===void 0&&(ft=new Ki,A[J]=ft),ft.getHandSpace()};function Z(J){let ft=S.indexOf(J.inputSource);if(ft===-1)return;let vt=A[ft];vt!==void 0&&(vt.update(J.inputSource,J.frame,c||a),vt.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",$);for(let J=0;J<A.length;J++){let ft=S[J];ft!==null&&(S[J]=null,A[J].disconnect(ft))}z=null,H=null,g.reset();for(let J in f)delete f[J];if(t.setRenderTarget(C),p=null,u=null,m=null,s=null,T=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(d.width,d.height,!1),D!==null){let J=D.camera;J.fov=D.fov,J.zoom=D.zoom,J.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",$),b.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(d),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Tt=null,pt=null;b.depth&&(pt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=b.stencil?An:Sn,Tt=b.stencil?bi:fn);let Nt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new We(u.textureWidth,u.textureHeight,{format:mn,type:qe,depthTexture:new Vn(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new We(p.framebufferWidth,p.framebufferHeight,{format:mn,type:qe,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(J){for(let ft=0;ft<J.removed.length;ft++){let vt=J.removed[ft],Tt=S.indexOf(vt);Tt>=0&&(S[Tt]=null,A[Tt].disconnect(vt))}for(let ft=0;ft<J.added.length;ft++){let vt=J.added[ft],Tt=S.indexOf(vt);if(Tt===-1){for(let Nt=0;Nt<A.length;Nt++)if(Nt>=S.length){S.push(vt),Tt=Nt;break}else if(S[Nt]===null){S[Nt]=vt,Tt=Nt;break}if(Tt===-1)break}let pt=A[Tt];pt&&pt.connect(vt)}}function W(J,ft){ft===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ft.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ft=J.near,vt=J.far;g.texture!==null&&(g.depthNear>0&&(ft=g.depthNear),g.depthFar>0&&(vt=g.depthFar)),I.near=N.near=R.near=ft,I.far=N.far=R.far=vt,(z!==I.near||H!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),z=I.near,H=I.far),I.layers.mask=J.layers.mask|6,R.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let Tt=J.parent,pt=I.cameras;W(I,Tt);for(let Nt=0;Nt<pt.length;Nt++)W(pt[Nt],Tt);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&J.isPerspectiveCamera&&(D={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,I,Tt)};function Q(J,ft,vt){vt===null?J.matrix.copy(ft.matrixWorld):(J.matrix.copy(vt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ft.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ft.projectionMatrix),J.projectionMatrixInverse.copy(ft.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Xr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(J){return f[J]};let gt=null;function _t(J,ft){if(h=ft.getViewerPose(c||a),_=ft,h!==null){let vt=h.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let Tt=!1;vt.length!==I.cameras.length&&(I.cameras.length=0,Tt=!0);for(let At=0;At<vt.length;At++){let Zt=vt[At],re=null;if(p!==null)re=p.getViewport(Zt);else{let Me=m.getViewSubImage(u,Zt);re=Me.viewport,At===0&&(t.setRenderTargetTextures(T,Me.colorTexture,Me.depthStencilTexture),t.setRenderTarget(T))}let Gt=B[At];Gt===void 0&&(Gt=new De,Gt.layers.enable(At),Gt.viewport=new se,B[At]=Gt),Gt.matrix.fromArray(Zt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Zt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(re.x,re.y,re.width,re.height),At===0&&(I.matrix.copy(Gt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Tt===!0&&I.cameras.push(Gt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){m=n.getBinding();let At=m.getDepthInformation(vt[0]);At&&At.isValid&&At.texture&&g.init(At,s.renderState)}if(pt&&pt.includes("camera-access")&&y){t.state.unbindTexture(),m=n.getBinding();for(let At=0;At<vt.length;At++){let Zt=vt[At].camera;if(Zt){let re=f[Zt];re||(re=new Us,f[Zt]=re);let Gt=m.getCameraImage(Zt);re.sourceTexture=Gt}}}}for(let vt=0;vt<A.length;vt++){let Tt=S[vt],pt=A[vt];Tt!==null&&pt!==void 0&&pt.update(Tt,ft,c||a)}gt&&gt(J,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),_=null}let zt=new Wh;zt.setAnimationLoop(_t),this.setAnimationLoop=function(J){gt=J},this.dispose=function(){}}},Qg=new Kt,tu=new Lt;tu.set(-1,0,0,0,1,0,0,0,1);function jg(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Sl(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,b,C,T){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),m(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),u(g,f),f.isMeshPhysicalMaterial&&p(g,f,T)):f.isMeshMatcapMaterial?(r(g,f),_(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),y(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,b,C):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Ee&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Ee&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let b=t.get(f),C=b.envMap,T=b.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(T)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(tu),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,b,C){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*b,g.scale.value=C*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function m(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,b){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ee&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,f){f.matcap&&(g.matcap.value=f.matcap)}function y(g,f){let b=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t0(i,t,e,n){let s={},r={};function a(b,C){let T=C.program;n.uniformBlockBinding(b,T,s[b.id])}function o(b,C){let T=s[b.id];T===void 0&&(_(b),T=l(b),s[b.id]=T,b.addEventListener("dispose",g));let A=C.program;n.updateUBOMapping(b,A);let S=t.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function l(b){let C=i.createBuffer(),T=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(b){let C=s[b.id],T=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let S=0,d=T.length;S<d;S++){let M=T[S];if(Array.isArray(M))for(let D=0,R=M.length;D<R;D++)h(M[D],S,D,A);else h(M,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,C,T,A){if(u(b,C,T,A)===!0){let S=b.__offset,d=b.value;if(Array.isArray(d)){let M=0;for(let D=0;D<d.length;D++){let R=d[D],N=y(R,!0);m(R,b.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else m(d,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,b.__data)}}function m(b,C,T){typeof b=="number"||typeof b=="boolean"?C[T]=b:b.isMatrix3?(C[T]=b.elements[0],C[T+1]=b.elements[1],C[T+2]=b.elements[2],C[T+3]=0,C[T+4]=b.elements[3],C[T+5]=b.elements[4],C[T+6]=b.elements[5],C[T+7]=0,C[T+8]=b.elements[6],C[T+9]=b.elements[7],C[T+10]=b.elements[8],C[T+11]=0):ArrayBuffer.isView(b)?C.set(b.subarray(0,C.length-T),T):b.toArray(C,T)}function u(b,C,T,A){let S=b.value,d=C+"_"+T;if(Array.isArray(S)){A[d]===void 0&&(A[d]=[]);let M=A[d],D=!1;for(let R=0;R<S.length;R++)p(S[R],M,R)===!0&&(D=!0);return D}return p(S,A,d)}function p(b,C,T){if(C[T]===void 0)return typeof b=="number"||typeof b=="boolean"?C[T]=b:ArrayBuffer.isView(b)?C[T]=b.slice():C[T]=b.clone(),!0;{let A=C[T];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return C[T]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(A.equals(b)===!1)return A.copy(b),!0}}return!1}function _(b){let C=b.uniforms,T=0,A=16;for(let d=0,M=C.length;d<M;d++){let D=Array.isArray(C[d])?C[d]:[C[d]];for(let R=0,N=D.length;R<N;R++){let B=D[R],I=Array.isArray(B.value)?B.value:[B.value],z=Array.isArray(C[d])||Array.isArray(B.value),H=T;for(let V=0,$=I.length;V<$;V++){let W=I[V],Q=y(W,z),gt=T%A,_t=gt%Q.boundary,zt=gt+_t;T+=_t,zt!==0&&A-zt<Q.storage&&(T+=A-zt),V===0&&(H=T),T+=Q.storage}let Z=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Z((T-H)/Float32Array.BYTES_PER_ELEMENT),B.__offset=H}}let S=T%A;return S>0&&(T+=A-S),b.__size=T,b.__cache={},this}function y(b,C){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=16,T.storage=48):b.isMatrix4?(T.boundary=16,T.storage=64):b.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(T.boundary=16,T.storage=b.byteLength):It("WebGLRenderer: Unsupported uniform value type.",b),C===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(b){let C=b.target;C.removeEventListener("dispose",g),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function f(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:f}}var e0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wn=null;function n0(){return wn===null&&(wn=new Cs(e0,16,16,oi,pn),wn.name="DFG_LUT",wn.minFilter=Ne,wn.magFilter=Ne,wn.wrapS=yn,wn.wrapT=yn,wn.generateMipmaps=!1,wn.needsUpdate=!0),wn}var io=class{constructor(t={}){let{canvas:e=mh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:p=qe}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=p,g=new Set([ya,va,xa]),f=new Set([qe,fn,ss,bi,ma,ga]),b=new Uint32Array(4),C=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,d=[],M=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,B=null,I=null,z=null,H=null;this._outputColorSpace=He;let Z=0,V=0,$=null,W=-1,Q=null,gt=new se,_t=new se,zt=null,J=new Xt(0),ft=0,vt=e.width,Tt=e.height,pt=1,Nt=null,de=null,At=new se(0,0,vt,Tt),Zt=new se(0,0,vt,Tt),re=!1,Gt=new vi,Me=new Kr,he=!1,Ze=!1,ae=new Kt,sn=new U,Se=new se,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function $e(){return $===null?pt:1}let L=n;function Qe(v,P){return e.getContext(v,P)}let oe,le,rt,me,wt,Dt,E,x,F,j,K,it,at,q,Y,st,xt,w,X,tt,nt,ct,ht;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),L===null){let P="webgl2";if(L=Qe(P,v),L===null)throw Qe(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(v){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Ct("WebGLRenderer: "+v.message),v}function Rt(){oe=new fm(L),oe.init(),nt=new Zg(L,oe),le=new nm(L,oe,t,nt),rt=new Yg(L,oe),le.reversedDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),I=L.createFramebuffer(),z=L.createFramebuffer(),H=L.createFramebuffer(),me=new gm(L),wt=new Dg,Dt=new Jg(L,oe,rt,wt,le,nt,me),E=new dm(R),x=new pd(L),ct=new tm(L,x),F=new pm(L,x,me,ct),j=new xm(L,F,x,ct,me),w=new _m(L,le,Dt),Y=new im(wt),K=new Lg(R,E,oe,le,ct,Y),it=new jg(R,wt),at=new Ug,q=new kg(oe),xt=new jp(R,E,rt,j,_,l),st=new qg(R,j,le),ht=new t0(L,me,le,rt),X=new em(L,oe,me),tt=new mm(L,oe,me),me.programs=K.programs,R.capabilities=le,R.extensions=oe,R.properties=wt,R.renderLists=at,R.shadowMap=st,R.state=rt,R.info=me}y!==qe&&(D=new ym(y,e.width,e.height,o,s,r));let et=new Fl(R,L);this.xr=et,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=oe.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=oe.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(v){v===void 0||v===pt||(pt=v,this.setSize(vt,Tt,!1))},this.getSize=function(v){return v.set(vt,Tt)},this.setSize=function(v,P,k=!0){if(et.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=v,Tt=P,e.width=Math.floor(v*pt),e.height=Math.floor(P*pt),k===!0&&(e.style.width=v+"px",e.style.height=P+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(vt*pt,Tt*pt).floor()},this.setDrawingBufferSize=function(v,P,k){vt=v,Tt=P,pt=k,e.width=Math.floor(v*k),e.height=Math.floor(P*k),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(y===qe){Ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(gt)},this.getViewport=function(v){return v.copy(At)},this.setViewport=function(v,P,k,O){v.isVector4?At.set(v.x,v.y,v.z,v.w):At.set(v,P,k,O),rt.viewport(gt.copy(At).multiplyScalar($e()).round())},this.getScissor=function(v){return v.copy(Zt)},this.setScissor=function(v,P,k,O){v.isVector4?Zt.set(v.x,v.y,v.z,v.w):Zt.set(v,P,k,O),rt.scissor(_t.copy(Zt).multiplyScalar($e()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(v){rt.setScissorTest(re=v)},this.setOpaqueSort=function(v){Nt=v},this.setTransparentSort=function(v){de=v},this.getClearColor=function(v){return v.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,k=!0){let O=0;if(v){let G=!1;if($!==null){let ot=$.texture.format;G=g.has(ot)}if(G){let ot=$.texture.type,yt=f.has(ot),lt=xt.getClearColor(),mt=xt.getClearAlpha(),Et=lt.r,Pt=lt.g,kt=lt.b;yt?(b[0]=Et,b[1]=Pt,b[2]=kt,b[3]=mt,L.clearBufferuiv(L.COLOR,0,b)):(C[0]=Et,C[1]=Pt,C[2]=kt,C[3]=mt,L.clearBufferiv(L.COLOR,0,C))}else O|=L.COLOR_BUFFER_BIT}P&&(O|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(O|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&L.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),B=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),D!==null&&D.dispose(),xt.dispose(),at.dispose(),q.dispose(),Dt.dispose(),wt.dispose(),E.dispose(),j.dispose(),F.dispose(),ct.dispose(),ht.dispose(),K.dispose(),et.dispose(),et.removeEventListener("sessionstart",$l),et.removeEventListener("sessionend",Ql),hi.stop()};function Ut(v){v.preventDefault(),yl("WebGLRenderer: Context Lost."),N=!0}function bt(){yl("WebGLRenderer: Context Restored."),N=!1;let v=me.autoReset,P=st.enabled,k=st.autoUpdate,O=st.needsUpdate,G=st.type;Rt(),me.autoReset=v,st.enabled=P,st.autoUpdate=k,st.needsUpdate=O,st.type=G}function ut(v){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ft(v){let P=v.target;P.removeEventListener("dispose",Ft),fe(P)}function fe(v){rn(v),wt.remove(v)}function rn(v){let P=wt.get(v).programs;P!==void 0&&(P.forEach(function(k){K.releaseProgram(k)}),(v.isShaderMaterial||v.isNodeMaterial)&&K.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,k,O,G,ot){P===null&&(P=Ge);let yt=G.isMesh&&G.matrixWorld.determinantAffine()<0,lt=Eu(v,P,k,O,G);rt.setMaterial(O,yt);let mt=k.index,Et=1;if(O.wireframe===!0){if(mt=F.getWireframeAttribute(k),mt===void 0)return;Et=2}let Pt=k.drawRange,kt=k.attributes.position,St=Pt.start*Et,Bt=(Pt.start+Pt.count)*Et;ot!==null&&(St=Math.max(St,ot.start*Et),Bt=Math.min(Bt,(ot.start+ot.count)*Et)),mt!==null?(St=Math.max(St,0),Bt=Math.min(Bt,mt.count)):kt!=null&&(St=Math.max(St,0),Bt=Math.min(Bt,kt.count));let ue=Bt-St;if(ue<0||ue===1/0)return;ct.setup(G,O,lt,k,mt);let jt,Qt=X;if(mt!==null&&(jt=x.get(mt),Qt=tt,Qt.setIndex(jt)),G.isMesh)O.wireframe===!0?(rt.setLineWidth(O.wireframeLinewidth*$e()),Qt.setMode(L.LINES)):Qt.setMode(L.TRIANGLES);else if(G.isLine){let Te=O.linewidth;Te===void 0&&(Te=1),rt.setLineWidth(Te*$e()),G.isLineSegments?Qt.setMode(L.LINES):G.isLineLoop?Qt.setMode(L.LINE_LOOP):Qt.setMode(L.LINE_STRIP)}else G.isPoints?Qt.setMode(L.POINTS):G.isSprite&&Qt.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Qt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Te=G._multiDrawStarts,Mt=G._multiDrawCounts,Le=G._multiDrawCount,Yt=mt?x.get(mt).bytesPerElement:1,ui=wt.get(O).currentProgram.getUniforms();for(let Ae=0;Ae<Le;Ae++)ui.setValue(L,"_gl_DrawID",Ae),Qt.render(Te[Ae]/Yt,Mt[Ae])}else if(G.isInstancedMesh)Qt.renderInstances(St,ue,G.count);else if(k.isInstancedBufferGeometry){let Te=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Mt=Math.min(k.instanceCount,Te);Qt.renderInstances(St,ue,Mt)}else Qt.render(St,ue)};function Kl(v,P,k,O){B!==null&&v.isNodeMaterial&&B.setObject(O,v),he===!0&&Y.setState(v,k,!1),v.transparent===!0&&v.side===Fe&&v.forceSinglePass===!1?(v.side=Ee,v.needsUpdate=!0,ds(v,P,O),v.side=ri,v.needsUpdate=!0,ds(v,P,O),v.side=Fe):ds(v,P,O)}this.compile=function(v,P,k=null){k===null&&(k=v),B!==null&&B.renderStart(v,P,k),S=q.get(k),S.init(P),M.push(S),k.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),v!==k&&v.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),Ze=this.localClippingEnabled,he=Y.init(this.clippingPlanes,Ze),he===!0&&Y.setGlobalState(this.clippingPlanes,P),B!==null&&st.render(S.state.shadowsArray,k,P);let O=new Set;return v.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ot=G.material;if(ot)if(Array.isArray(ot))for(let yt=0;yt<ot.length;yt++){let lt=ot[yt];Kl(lt,k,P,G),O.add(lt)}else Kl(ot,k,P,G),O.add(ot)}),S=M.pop(),B!==null&&B.renderEnd(),O},this.compileAsync=function(v,P,k=null){let O=this.compile(v,P,k);return new Promise(G=>{function ot(){if(O.forEach(function(yt){let mt=wt.get(yt).currentProgram;(mt===void 0||mt.isReady())&&O.delete(yt)}),O.size===0){G(v);return}setTimeout(ot,10)}oe.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let go=null;function Su(v){go&&go(v)}function $l(){hi.stop()}function Ql(){hi.start()}let hi=new Wh;hi.setAnimationLoop(Su),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(v){go=v,et.setAnimationLoop(v),v===null?hi.stop():hi.start()},et.addEventListener("sessionstart",$l),et.addEventListener("sessionend",Ql),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(v,P);let k=et.enabled===!0&&et.isPresenting===!0,O=D!==null&&($===null||k)&&D.begin(R,$);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(P),P=et.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,P,$),S=q.get(v,M.length),S.init(P),S.state.textureUnits=Dt.getTextureUnits(),M.push(S),ae.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Me.setFromArrayCamera(P):Gt.setFromProjectionMatrix(ae,tn,P.reversedDepth),Ze=this.localClippingEnabled,he=Y.init(this.clippingPlanes,Ze),A=at.get(v,d.length),A.init(),d.push(A),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let yt=R.xr.getDepthSensingMesh();yt!==null&&_o(yt,P,-1/0,R.sortObjects)}_o(v,P,0,R.sortObjects),A.finish(),B!==null&&B.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(Nt,de),Ke=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Ke&&xt.addToRenderList(A,v),this.info.autoReset===!0&&this.info.reset(),he===!0&&Y.beginShadows();let G=S.state.shadowsArray;if(st.render(G,v,P),he===!0&&Y.endShadows(),(O&&D.hasRenderPass())===!1){let yt=A.opaque,lt=A.transmissive;if(S.setupLights(),P.isArrayCamera){let mt=P.cameras;if(lt.length>0)for(let Et=0,Pt=mt.length;Et<Pt;Et++){let kt=mt[Et];tc(yt,lt,v,kt)}Ke&&xt.render(v);for(let Et=0,Pt=mt.length;Et<Pt;Et++){let kt=mt[Et];jl(A,v,kt,kt.viewport)}}else lt.length>0&&tc(yt,lt,v,P),Ke&&xt.render(v),jl(A,v,P)}$!==null&&V===0&&(Dt.updateMultisampleRenderTarget($),Dt.updateRenderTargetMipmap($)),O&&D.end(R),v.isScene===!0&&v.onAfterRender(R,v,P),ct.resetDefaultState(),W=-1,Q=null,M.pop(),M.length>0?(S=M[M.length-1],Dt.setTextureUnits(S.state.textureUnits),he===!0&&Y.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,d.pop(),d.length>0?A=d[d.length-1]:A=null,B!==null&&B.renderEnd()};function _o(v,P,k,O){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)k=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)S.pushLight(v),v.castShadow&&S.pushShadow(v);else if(v.isSprite){let yt=P.isArrayCamera?Me:Gt;if(!v.frustumCulled||v.intersectsFrustum(yt)){O&&Se.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ae);let lt=j.update(v),mt=v.material;mt.visible&&A.push(v,lt,mt,k,Se.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let yt=P.isArrayCamera?Me:Gt;if(!v.frustumCulled||v.intersectsFrustum(yt)){let lt=j.update(v),mt=v.material;if(O&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Se.copy(v.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Se.copy(lt.boundingSphere.center)),Se.applyMatrix4(v.matrixWorld).applyMatrix4(ae)),Array.isArray(mt)){let Et=lt.groups;for(let Pt=0,kt=Et.length;Pt<kt;Pt++){let St=Et[Pt],Bt=mt[St.materialIndex];Bt&&Bt.visible&&A.push(v,lt,Bt,k,Se.z,St,P)}}else mt.visible&&A.push(v,lt,mt,k,Se.z,null,P)}}}let ot=v.children;for(let yt=0,lt=ot.length;yt<lt;yt++)_o(ot[yt],P,k,O)}function jl(v,P,k,O){let{opaque:G,transmissive:ot,transparent:yt}=v;S.setupLightsView(k),he===!0&&Y.setGlobalState(R.clippingPlanes,k),O&&rt.viewport(gt.copy(O)),G.length>0&&ir(G,P,k),ot.length>0&&ir(ot,P,k),yt.length>0&&ir(yt,P,k),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function tc(v,P,k,O){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[O.id]===void 0){let St=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[O.id]=new We(1,1,{generateMipmaps:!0,type:St?pn:qe,minFilter:Si,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Vt.workingColorSpace})}let ot=S.state.transmissionRenderTarget[O.id],yt=O.viewport||gt;ot.setSize(yt.z*R.transmissionResolutionScale,yt.w*R.transmissionResolutionScale);let lt=R.getRenderTarget(),mt=R.getActiveCubeFace(),Et=R.getActiveMipmapLevel();R.setRenderTarget(ot),R.getClearColor(J),ft=R.getClearAlpha(),ft<1&&R.setClearColor(16777215,.5),R.clear(),Ke&&xt.render(k);let Pt=R.toneMapping;R.toneMapping=Tn;let kt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),S.setupLightsView(O),he===!0&&Y.setGlobalState(R.clippingPlanes,O),ir(v,k,O),Dt.updateMultisampleRenderTarget(ot),Dt.updateRenderTargetMipmap(ot),oe.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Bt=0,ue=P.length;Bt<ue;Bt++){let jt=P[Bt],{object:Qt,geometry:Te,material:Mt,group:Le}=jt;if(Mt.side===Fe&&Qt.layers.test(O.layers)){let Yt=Mt.side;Mt.side=Ee,Mt.needsUpdate=!0,ec(Qt,k,O,Te,Mt,Le),Mt.side=Yt,Mt.needsUpdate=!0,St=!0}}St===!0&&(Dt.updateMultisampleRenderTarget(ot),Dt.updateRenderTargetMipmap(ot))}R.setRenderTarget(lt,mt,Et),R.setClearColor(J,ft),kt!==void 0&&(O.viewport=kt),R.toneMapping=Pt}function ir(v,P,k){let O=P.isScene===!0?P.overrideMaterial:null;for(let G=0,ot=v.length;G<ot;G++){let yt=v[G],{object:lt,geometry:mt,group:Et}=yt,Pt=yt.material;Pt.allowOverride===!0&&O!==null&&(Pt=O),lt.layers.test(k.layers)&&ec(lt,P,k,mt,Pt,Et)}}function ec(v,P,k,O,G,ot){B!==null&&G.isNodeMaterial&&B.setObject(v,G),v.onBeforeRender(R,P,k,O,G,ot),v.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),G.onBeforeRender(R,P,k,O,v,ot),G.transparent===!0&&G.side===Fe&&G.forceSinglePass===!1?(G.side=Ee,G.needsUpdate=!0,R.renderBufferDirect(k,P,O,G,v,ot),G.side=ri,G.needsUpdate=!0,R.renderBufferDirect(k,P,O,G,v,ot),G.side=Fe):R.renderBufferDirect(k,P,O,G,v,ot),v.onAfterRender(R,P,k,O,G,ot)}function nc(v){let P=0;for(let k of v)k.texture!==null&&P++;return P}function ds(v,P,k){P.isScene!==!0&&(P=Ge);let O=wt.get(v),G=S.state.lights,ot=S.state.shadowsArray,yt=G.state.version,lt=K.getParameters(v,G.state,ot,P,k,S.state.lightProbeGridArray),mt=K.getProgramCacheKey(lt),Et=O.programs;O.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,O.fog=P.fog;let Pt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;O.envMap=E.get(v.envMap||O.environment,Pt),O.envMapRotation=O.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Et===void 0&&(v.addEventListener("dispose",Ft),Et=new Map,O.programs=Et,O.programVariants=new Map);let kt=Et.get(mt);if(kt!==void 0){if(O.currentProgram===kt&&O.lightsStateVersion===yt)return sc(v,lt),kt}else lt.uniforms=K.getUniforms(v),B!==null&&v.isNodeMaterial&&B.build(v,k,lt),v.onBeforeCompile(lt,R),kt=K.acquireProgram(lt,mt),Et.set(mt,kt),O.uniforms=lt.uniforms;let St=O.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(St.clippingPlanes=Y.uniform),sc(v,lt),O.needsLights=Au(v),O.lightsStateVersion=yt,O.needsLights&&(St.ambientLightColor.value=G.state.ambient,St.sunLights.value=G.state.sun,St.sunLightShadows.value=G.state.sunShadow,St.directionalLights.value=G.state.directional,St.directionalLightShadows.value=G.state.directionalShadow,St.spotLights.value=G.state.spot,St.spotLightShadows.value=G.state.spotShadow,St.rectAreaLights.value=G.state.rectArea,St.ltc_1.value=G.state.rectAreaLTC1,St.ltc_2.value=G.state.rectAreaLTC2,St.pointLights.value=G.state.point,St.pointLightShadows.value=G.state.pointShadow,St.hemisphereLights.value=G.state.hemi,St.sunShadowMatrix.value=G.state.sunShadowMatrix,St.sunShadowCascade.value=G.state.sunShadowCascade,St.directionalShadowMatrix.value=G.state.directionalShadowMatrix,St.spotLightMatrix.value=G.state.spotLightMatrix,St.spotLightMap.value=G.state.spotLightMap,St.pointShadowMatrix.value=G.state.pointShadowMatrix),O.numLightProbeGrids=nc(S.state.lightProbeGridArray),O.currentProgram=kt,O.uniformsList=null,kt}function bu(v,P,k,O,G){let ot=wt.get(v),yt=ot.currentProgram.id+","+O+","+G,lt=ot.programVariants.get(yt);return lt===void 0?(lt=ds(v,P,k),ot.programVariants.set(yt,lt)):(ot.currentProgram=lt,ot.uniformsList=null,ot.outputColorSpace=O,ot.toneMapping=G),lt}function ic(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=rs.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function sc(v,P){let k=wt.get(v);k.outputColorSpace=P.outputColorSpace,k.batching=P.batching,k.batchingColor=P.batchingColor,k.instancing=P.instancing,k.instancingColor=P.instancingColor,k.instancingMorph=P.instancingMorph,k.skinning=P.skinning,k.morphTargets=P.morphTargets,k.morphNormals=P.morphNormals,k.morphColors=P.morphColors,k.morphTargetsCount=P.morphTargetsCount,k.numClippingPlanes=P.numClippingPlanes,k.numIntersection=P.numClipIntersection,k.vertexAlphas=P.vertexAlphas,k.vertexTangents=P.vertexTangents,k.toneMapping=P.toneMapping}function Eu(v,P,k,O,G){P.isScene!==!0&&(P=Ge),Dt.resetTextureUnits();let ot=P.fog,yt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?P.environment:null,lt=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Vt.workingColorSpace,mt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Et=E.get(O.envMap||yt,mt),Pt=O.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,kt=!!k.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),St=!!k.morphAttributes.position,Bt=!!k.morphAttributes.normal,ue=!!k.morphAttributes.color,jt=Tn;O.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(jt=R.toneMapping);let Qt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Te=Qt!==void 0?Qt.length:0,Mt=wt.get(O),Le=S.state.lights;if(he===!0&&(Ze===!0||v!==Q)){let ne=v===Q&&O.id===W;Y.setState(O,v,ne)}let Yt=!1,ui=!1;O.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==Le.state.version||G.isBatchedMesh&&Mt.batching===!1||!G.isBatchedMesh&&Mt.batching===!0||G.isBatchedMesh&&Mt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Mt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Mt.instancing===!1||!G.isInstancedMesh&&Mt.instancing===!0||G.isSkinnedMesh&&Mt.skinning===!1||!G.isSkinnedMesh&&Mt.skinning===!0||G.isInstancedMesh&&Mt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Mt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Mt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Mt.instancingMorph===!1&&G.morphTexture!==null||Mt.envMap!==Et||O.fog===!0&&Mt.fog!==ot||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Y.numPlanes||Mt.numIntersection!==Y.numIntersection)||Mt.vertexAlphas!==Pt||Mt.vertexTangents!==kt||Mt.morphTargets!==St||Mt.morphNormals!==Bt||Mt.morphColors!==ue||Mt.morphTargetsCount!==Te||Mt.numLightProbeGrids!==nc(S.state.lightProbeGridArray)?Yt=!0:(Mt.outputColorSpace!==lt||Mt.toneMapping!==jt)&&(ui=!0):(Yt=!0,Mt.__version=O.version);let Ae=Mt.currentProgram;(Yt===!0||ui===!0)&&(Ae=ui===!0?bu(O,P,G,lt,jt):ds(O,P,G),B&&O.isNodeMaterial&&B.onUpdateProgram(O,Ae,Mt));let sr=!1,Jn=!1,di=!1,qt=Ae.getUniforms(),ye=Mt.uniforms;if(rt.useProgram(Ae.program)&&(sr=!0,Jn=!0,di=!0),O.id!==W&&(W=O.id,Jn=!0),sr||Q!==v){rt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),qt.setValue(L,"projectionMatrix",v.projectionMatrix),qt.setValue(L,"viewMatrix",v.matrixWorldInverse);let ge=qt.map.cameraPosition;ge!==void 0&&ge.setValue(L,sn.setFromMatrixPosition(v.matrixWorld)),le.logarithmicDepthBuffer&&qt.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&qt.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,Jn=!0,di=!0)}if(Mt.needsLights&&(Le.state.sunShadowMap.length>0&&qt.setValue(L,"sunShadowMap",Le.state.sunShadowMap,Dt),Le.state.directionalShadowMap.length>0&&qt.setValue(L,"directionalShadowMap",Le.state.directionalShadowMap,Dt),Le.state.spotShadowMap.length>0&&qt.setValue(L,"spotShadowMap",Le.state.spotShadowMap,Dt),Le.state.pointShadowMap.length>0&&qt.setValue(L,"pointShadowMap",Le.state.pointShadowMap,Dt)),G.isSkinnedMesh){qt.setOptional(L,G,"bindMatrix"),qt.setOptional(L,G,"bindMatrixInverse");let ne=G.skeleton;ne&&(ne.boneTexture===null&&ne.computeBoneTexture(),qt.setValue(L,"boneTexture",ne.boneTexture,Dt))}G.isBatchedMesh&&(qt.setOptional(L,G,"batchingTexture"),qt.setValue(L,"batchingTexture",G._matricesTexture,Dt),qt.setOptional(L,G,"batchingIdTexture"),qt.setValue(L,"batchingIdTexture",G._indirectTexture,Dt),qt.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&qt.setValue(L,"batchingColorTexture",G._colorsTexture,Dt));let an=k.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&w.update(G,k,Ae),(Jn||Mt.receiveShadow!==G.receiveShadow)&&(Mt.receiveShadow=G.receiveShadow,qt.setValue(L,"receiveShadow",G.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&P.environment!==null&&(ye.envMapIntensity.value=P.environmentIntensity),ye.dfgLUT!==void 0&&(ye.dfgLUT.value=n0()),Jn){if(qt.setValue(L,"toneMappingExposure",R.toneMappingExposure),Mt.needsLights&&Tu(ye,di),ot&&O.fog===!0&&it.refreshFogUniforms(ye,ot),it.refreshMaterialUniforms(ye,O,pt,Tt,S.state.transmissionRenderTarget[v.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let ne=T,ge=0;for(let _n of S.state.lightProbeGridArray)_n.texture!==null&&(ne.textures[ge]=_n.texture,ne.min[ge]=_n.boundingBox.min,ne.max[ge]=_n.boundingBox.max,ne.resolution[ge]=_n.resolution,ne.intensity[ge]=_n.intensity,ge++);for(let _n in ne)ne[_n].length=ge;ye.probesSH.value=ne.textures,ye.probesMin.value=ne.min,ye.probesMax.value=ne.max,ye.probesResolution.value=ne.resolution,ye.probesIntensity.value=ne.intensity}rs.upload(L,ic(Mt),ye,Dt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(rs.upload(L,ic(Mt),ye,Dt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&qt.setValue(L,"center",G.center),qt.setValue(L,"modelViewMatrix",G.modelViewMatrix),qt.setValue(L,"normalMatrix",G.normalMatrix),qt.setValue(L,"modelMatrix",G.matrixWorld),O.uniformsGroups!==void 0){let ne=O.uniformsGroups;for(let ge=0,_n=ne.length;ge<_n;ge++){let ac=ne[ge];ht.update(ac,Ae),ht.bind(ac,Ae)}}return Ae}function Tu(v,P){v.ambientLightColor.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function Au(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(v,P,k){let O=wt.get(v);O.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),wt.get(v.texture).__webglTexture=P,wt.get(v.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:k,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let k=wt.get(v);k.__webglFramebuffer=P,k.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,k=0){$=v,Z=P,V=k;let O=null,G=!1,ot=!1;if(v){let lt=wt.get(v);if(lt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(L.FRAMEBUFFER,lt.__webglFramebuffer),gt.copy(v.viewport),_t.copy(v.scissor),zt=v.scissorTest,rt.viewport(gt),rt.scissor(_t),rt.setScissorTest(zt),W=-1;return}else if(lt.__webglFramebuffer===void 0)Dt.setupRenderTarget(v);else if(lt.__hasExternalTextures)Dt.rebindTextures(v,wt.get(v.texture).__webglTexture,wt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Pt=v.depthTexture;if(lt.__boundDepthTexture!==Pt){if(Pt!==null&&wt.has(Pt)&&(v.width!==Pt.image.width||v.height!==Pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(v)}}let mt=v.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(ot=!0);let Et=wt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Et[P])?O=Et[P][k]:O=Et[P],G=!0):v.samples>0&&Dt.useMultisampledRTT(v)===!1?O=wt.get(v).__webglMultisampledFramebuffer:Array.isArray(Et)?O=Et[k]:O=Et,gt.copy(v.viewport),_t.copy(v.scissor),zt=v.scissorTest}else gt.copy(At).multiplyScalar(pt).round(),_t.copy(Zt).multiplyScalar(pt).round(),zt=re;if(k!==0&&(O=I),rt.bindFramebuffer(L.FRAMEBUFFER,O)&&rt.drawBuffers(v,O),rt.viewport(gt),rt.scissor(_t),rt.setScissorTest(zt),G){let lt=wt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,lt.__webglTexture,k)}else if(ot){let lt=P;for(let mt=0;mt<v.textures.length;mt++){let Et=wt.get(v.textures[mt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+mt,Et.__webglTexture,k,lt)}}else if(v!==null&&k!==0){let lt=wt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,lt.__webglTexture,k)}W=-1};function rc(v){let P=wt.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=le.textureFormatReadable(v.format),P.__typeReadable=le.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,k,O,G,ot,yt,lt=0){if(!(v&&v.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=wt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&yt!==void 0&&(mt=mt[yt]),Array.isArray(mt)&&(mt=mt[0]),mt){let Et=rt.getBoundFramebuffer(L.READ_FRAMEBUFFER);rt.bindFramebuffer(L.READ_FRAMEBUFFER,mt);try{let Pt=v.textures[lt],kt=Pt.format,St=Pt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+lt);let Bt=rc(Pt);if(Bt.__formatReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-O&&k>=0&&k<=v.height-G&&L.readPixels(P,k,O,G,nt.convert(kt),nt.convert(St),ot)}finally{rt.bindFramebuffer(L.READ_FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(v,P,k,O,G,ot,yt,lt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=wt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&yt!==void 0&&(mt=mt[yt]),Array.isArray(mt)&&(mt=mt[0]),mt)if(P>=0&&P<=v.width-O&&k>=0&&k<=v.height-G){let Et=rt.getBoundFramebuffer(L.READ_FRAMEBUFFER);rt.bindFramebuffer(L.READ_FRAMEBUFFER,mt);let Pt=v.textures[lt],kt=Pt.format,St=Pt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+lt);let Bt=rc(Pt);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ue),L.bufferData(L.PIXEL_PACK_BUFFER,ot.byteLength,L.STREAM_READ),L.readPixels(P,k,O,G,nt.convert(kt),nt.convert(St),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(L.READ_FRAMEBUFFER,Et);let jt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await _h(L,jt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ue),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ot),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(ue),L.deleteSync(jt),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,k=0){let O=Math.pow(2,-k),G=Math.floor(v.image.width*O),ot=Math.floor(v.image.height*O),yt=P!==null?P.x:0,lt=P!==null?P.y:0;Dt.setTexture2D(v,0),rt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,k,0,0,yt,lt,G,ot),rt.unbindTexture()},this.copyTextureToTexture=function(v,P,k=null,O=null,G=0,ot=0){let yt,lt,mt,Et,Pt,kt,St,Bt,ue,jt=v.isCompressedTexture?v.mipmaps[ot]:v.image;if(k!==null)yt=k.max.x-k.min.x,lt=k.max.y-k.min.y,mt=k.isBox3?k.max.z-k.min.z:1,Et=k.min.x,Pt=k.min.y,kt=k.isBox3?k.min.z:0;else{let qt=Math.pow(2,-G);yt=Math.floor(v.width*qt),lt=Math.floor(v.height*qt),v.isDataArrayTexture?mt=jt.depth:v.isData3DTexture?mt=Math.floor(jt.depth*qt):mt=1,Et=0,Pt=0,kt=0}O!==null?(St=O.x,Bt=O.y,ue=O.z):(St=0,Bt=0,ue=0);let Qt=nt.convert(P.format),Te=nt.convert(P.type),Mt;P.isData3DTexture?(Dt.setTexture3D(P,0),Mt=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Dt.setTexture2DArray(P,0),Mt=L.TEXTURE_2D_ARRAY):(Dt.setTexture2D(P,0),Mt=L.TEXTURE_2D),rt.activeTexture(L.TEXTURE0),rt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),rt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),rt.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);let Le=rt.getParameter(L.UNPACK_ROW_LENGTH),Yt=rt.getParameter(L.UNPACK_IMAGE_HEIGHT),ui=rt.getParameter(L.UNPACK_SKIP_PIXELS),Ae=rt.getParameter(L.UNPACK_SKIP_ROWS),sr=rt.getParameter(L.UNPACK_SKIP_IMAGES);rt.pixelStorei(L.UNPACK_ROW_LENGTH,jt.width),rt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,jt.height),rt.pixelStorei(L.UNPACK_SKIP_PIXELS,Et),rt.pixelStorei(L.UNPACK_SKIP_ROWS,Pt),rt.pixelStorei(L.UNPACK_SKIP_IMAGES,kt);let Jn=v.isDataArrayTexture||v.isData3DTexture,di=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let qt=wt.get(v),ye=wt.get(P),an=wt.get(qt.__renderTarget),ne=wt.get(ye.__renderTarget);rt.bindFramebuffer(L.READ_FRAMEBUFFER,an.__webglFramebuffer),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let ge=0;ge<mt;ge++)Jn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wt.get(v).__webglTexture,G,kt+ge),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wt.get(P).__webglTexture,ot,ue+ge)),L.blitFramebuffer(Et,Pt,Et+yt,Pt+lt,St,Bt,St+yt,Bt+lt,L.DEPTH_BUFFER_BIT,L.NEAREST);rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(G!==0||v.isRenderTargetTexture||wt.has(v)){let qt=wt.get(v),ye=wt.get(P);rt.bindFramebuffer(L.READ_FRAMEBUFFER,z),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,H);for(let an=0;an<mt;an++)Jn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qt.__webglTexture,G,kt+an):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,qt.__webglTexture,G),di?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ye.__webglTexture,ot,ue+an):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ye.__webglTexture,ot),G!==0?L.blitFramebuffer(Et,Pt,Et+yt,Pt+lt,St,Bt,St+yt,Bt+lt,L.COLOR_BUFFER_BIT,L.NEAREST):di?L.copyTexSubImage3D(Mt,ot,St,Bt,ue+an,Et,Pt,yt,lt):L.copyTexSubImage2D(Mt,ot,St,Bt,Et,Pt,yt,lt);rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else di?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(Mt,ot,St,Bt,ue,yt,lt,mt,Qt,Te,jt.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(Mt,ot,St,Bt,ue,jt.width,jt.height,mt,Qt,jt.data):L.texSubImage3D(Mt,ot,St,Bt,ue,yt,lt,mt,Qt,Te,jt):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ot,St,Bt,yt,lt,Qt,Te,jt.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ot,St,Bt,jt.width,jt.height,Qt,jt.data):L.texSubImage2D(L.TEXTURE_2D,ot,St,Bt,yt,lt,Qt,Te,jt);rt.pixelStorei(L.UNPACK_ROW_LENGTH,Le),rt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Yt),rt.pixelStorei(L.UNPACK_SKIP_PIXELS,ui),rt.pixelStorei(L.UNPACK_SKIP_ROWS,Ae),rt.pixelStorei(L.UNPACK_SKIP_IMAGES,sr),ot===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&L.generateMipmap(Mt),rt.unbindTexture()},this.initRenderTarget=function(v){wt.get(v).__webglFramebuffer===void 0&&Dt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Dt.setTextureCube(v,0):v.isData3DTexture?Dt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Dt.setTexture2DArray(v,0):Dt.setTexture2D(v,0),rt.unbindTexture()},this.resetState=function(){Z=0,V=0,$=null,rt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Vt._getUnpackColorSpace()}};var eu="data:image/webp;base64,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";var nu="data:image/webp;base64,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";var iu="data:image/webp;base64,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";var Ln=Object.assign({seed:1234567,lime:[1,1,1],moss:0,sun:[1,.84,.58],deep:[.008,.22,.21],shal:[.1,.42,.33],gear:[1,.17,.02],rope:[1,.22,.03],low:[.08,.46,.4]},window.CFG||{}),tr=i=>"vec3("+i.map(t=>t.toFixed(3)).join(",")+")",Gl=document.getElementById("gl"),hu=document.getElementById("descent"),wi=Math.min(innerWidth,innerHeight)<600,kl=matchMedia("(prefers-reduced-motion:reduce)").matches,Wl=location.hash==="#test",Oe=new Uint8Array(512);{let i=Ln.seed,t=()=>(i=i*16807%2147483647)/2147483647,e=[...Array(256).keys()];for(let n=255;n>0;n--){let s=t()*(n+1)|0;[e[n],e[s]]=[e[s],e[n]]}for(let n=0;n<512;n++)Oe[n]=e[n&255]}var Ol=i=>i*i*i*(i*(i*6-15)+10),Be=(i,t,e)=>i+(t-i)*e,li=(i,t,e,n)=>{i&=15;let s=i<8?t:e,r=i<4?e:i==12||i==14?t:n;return(i&1?-s:s)+(i&2?-r:r)};function Dn(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e);i-=n,t-=s,e-=r;let a=Ol(i),o=Ol(t),l=Ol(e),c=Oe[n&255]+(s&255),h=Oe[n+1&255]+(s&255),m=Oe[c&511]+(r&255),u=Oe[c+1&511]+(r&255),p=Oe[h&511]+(r&255),_=Oe[h+1&511]+(r&255);return Be(Be(Be(li(Oe[m&511],i,t,e),li(Oe[p&511],i-1,t,e),a),Be(li(Oe[u&511],i,t-1,e),li(Oe[_&511],i-1,t-1,e),a),o),Be(Be(li(Oe[m+1&511],i,t,e-1),li(Oe[p+1&511],i-1,t,e-1),a),Be(li(Oe[u+1&511],i,t-1,e-1),li(Oe[_+1&511],i-1,t-1,e-1),a),o),l)}var ao=(i,t,e,n)=>{let s=0,r=1,a=0;for(let o=0;o<n;o++)s+=Dn(i,t,e)*r,a+=r,r*=.5,i*=2.03,t*=2.03,e*=2.03;return s/a},Pn=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e)),qn=-46,uu=9,o0=13,ls=6.2,l0=o0+9,Vl=Math.PI*ls/2,c0=Vl+l0;function er(i,t,e){let n=Pn(-9,9,t)*5.5+Pn(-30,-46,t)*1.6,s=Math.abs(i),r=i<0?-1:1,a,o,l,c;if(s<Vl){let f=s/ls;l=-Math.sin(f)*r,c=Math.cos(f),a=-l*ls,o=-9-c*ls}else l=-r,c=0,a=r*ls,o=-9+(s-Vl);let h=Math.sin((o+9)*.13)*1.8*Pn(0,10,o+9),m=a*.16,u=o*.16,p=ao(m,t*.07,u,3)*4.6,_=t+ao(a*.12,t*.1,o*.12+9,2)*5,y=_/2.9,g=y-Math.floor(y);return p+=(Pn(0,.22,g)-g)*(.9+.9*Dn(m*2,Math.floor(y)*3.1,u*2)),p+=ao(a*.5,t*.28,o*.5+30,4)*1.25,p+=(1-Math.abs(Dn(a*.35,t*.09,o*.35))*3)*.4,p-=n,p=Math.min(p,ls*(.5-.2*Pn(-4,3,o))),e.x=a+l*p+h,e.y=t+(t>4?ao(a*.2,3,o*.2,3)*4*Pn(4,uu,t):0),e.z=o+c*p,e.nx=l,e.nz=c,e.d=p,e}var nn=wi?250:430,ci=wi?300:520,ee={},Ai=new Float32Array((nn+1)*(ci+1)*3),du=new Float32Array((nn+1)*(ci+1)*2),fu=new Float32Array((nn+1)*(ci+1)*3),Ti=new Uint32Array(nn*ci*6);for(let i=0,t=0;i<=ci;i++)for(let e=0;e<=nn;e++,t++){let n=e/nn*2-1,s=Math.sign(n)*Math.pow(Math.abs(n),1.25)*c0,r=Be(qn-2,uu,i/ci);er(s,r,ee),Ai.set([ee.x,ee.y,ee.z],t*3),du.set([s,r],t*2),fu.set([ee.nz,0,-ee.nx],t*3)}for(let i=0,t=0;i<ci;i++)for(let e=0;e<nn;e++){let n=i*(nn+1)+e;Ti[t++]=n,Ti[t++]=n+1,Ti[t++]=n+nn+1,Ti[t++]=n+1,Ti[t++]=n+nn+2,Ti[t++]=n+nn+1}var Ri=new be;Ri.setAttribute("position",new Ce(Ai,3));Ri.setAttribute("uv",new Ce(du,2));Ri.setAttribute("tang",new Ce(fu,3));Ri.setIndex(new Ce(Ti,1));Ri.computeVertexNormals();var cs=new io({canvas:Gl,antialias:!wi,powerPreference:"high-performance",preserveDrawingBuffer:Wl}),js=1,Bl=0,oo=0;cs.outputColorSpace=xi;var Je=new Es,In=new De(50,1,.1,140),h0=new Os,Xl=i=>{let t=h0.load(i,()=>{ql++,(Wl||kl)&&mo()});return t.wrapS=t.wrapT=qi,t.anisotropy=8,t},ql=0,pu=Xl(eu),uo=Xl(nu),mu=Xl(iu),Yn={value:0},hs=`
precision highp float;
const vec3 SUN=normalize(vec3(-.5,.78,.3));
uniform float t;
float lit(vec3 p){float k=(p.x+7.)/.641;float h=p.y+k*1.0;return smoothstep(-2.,3.5,h-3.);}
vec3 fogc(float y){return mix(vec3(.10,.36,.36),mix(vec3(.42,.62,.60),vec3(.80,.90,.90),smoothstep(-14.,6.,y)),smoothstep(-48.,-14.,y));}
vec3 fin(vec3 c){c*=.88;float l=dot(c,vec3(.3,.59,.11));c=max(mix(vec3(l),c,1.12),0.);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}
vec3 fogit(vec3 c,vec3 p){float d=distance(p,cameraPosition);float f=1.-exp(-max(d-9.,0.)*.022);return mix(c,fogc(p.y+(p.y-cameraPosition.y)*.3)*.62,f*.62);}
`,u0="varying vec3 W,Nn,Tn;varying vec2 q;attribute vec3 tang;void main(){W=position;q=uv;Nn=normal;Tn=tang;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",d0=new _e({uniforms:{t:Yn,rk:{value:pu},wv:{value:mu},fl:{value:uo}},vertexShader:u0,side:Fe,fragmentShader:hs+`
varying vec3 W,Nn,Tn;varying vec2 q;uniform sampler2D rk,wv,fl;
void main(){
 vec3 a=texture2D(rk,q/8.5).rgb,b=texture2D(rk,q.yx*vec2(1.,1.)/2.9+.37).rgb;
 vec3 n0=normalize(Nn);vec3 T0=normalize(Tn),B0=vec3(0,1,0);
 vec2 g=(a.xy-.5)*2.1+(b.yx-.5)*.45;
 vec3 n=normalize(n0+T0*g.x+B0*g.y);
 float cav=a.z*(.72+.28*b.z);
 float macro=texture2D(fl,q/31.).g, streak=texture2D(fl,vec2(q.x/9.,q.y/46.)).b, band=texture2D(fl,vec2(q.x/90.,q.y/13.)).r;
 vec3 lime=mix(vec3(.46,.39,.30),vec3(.80,.72,.58),band);
 lime=mix(lime,vec3(.50,.50,.47),smoothstep(.45,.8,macro)*.7);
 lime=mix(lime,vec3(.55,.33,.18),smoothstep(.62,.9,streak)*.45);         // iron stains
 float wet=smoothstep(9.,1.5,abs(q.x-1.2))*.85; wet=max(wet,smoothstep(-36.,-45.,W.y)*.9);
 wet=max(wet,smoothstep(.62,.8,texture2D(fl,vec2(q.x/5.,q.y/60.)+.3).b)*.6);
 float up=n0.y*.8+n.y*.35;
 float moss=smoothstep(.25,.72,up+`+Ln.moss.toFixed(3)+`+(macro-.5)*.95+wet*.14)*smoothstep(-47.,-30.,W.y)*.95;
 vec3 mc=mix(vec3(.045,.085,.02),vec3(.15,.215,.055),b.z*a.z);
 vec3 al=mix(lime*mix(1.,.45,wet),mc,moss);
 al*=mix(vec3(1.),`+tr(Ln.lime)+`,1.-moss)*mix(.30,1.1,cav);
 float sun=max(dot(n,SUN),0.)*lit(W);
 float open=exp((min(W.y,4.)-4.)*.034);
 vec3 amb=vec3(.62,.80,.86)*open*(.55+.45*n.y)*.62+vec3(.95,.74,.50)*open*.30*(.6+.4*n.x);
 float low=exp(-(W.y+46.)*.10);
 amb+=`+tr(Ln.low)+`*low*(.75-.4*n.y)*.8+vec3(.05,.09,.09);
 float ca=pow(texture2D(wv,vec2(W.x+W.z,W.y)*.16+t*.012).r*texture2D(wv,vec2(W.z-W.x,-W.y)*.13-t*.015).g*2.1,3.);
 amb+=vec3(.5,1.,.8)*ca*exp(-(W.y+46.)*.22)*.55;
 vec3 c=al*(amb*mix(.55,1.,cav)+`+tr(Ln.sun)+`*sun*3.1);
 vec3 v=normalize(cameraPosition-W),h=normalize(v+SUN);
 float sp=pow(max(dot(n,h),0.),42.)*lit(W)*1.2;
 float fr=pow(1.-max(dot(n,v),0.),4.);
 c+=wet*(1.-moss)*(vec3(1.,.95,.85)*sp+vec3(.55,.8,.82)*fr*open*.55*cav);
 gl_FragColor=vec4(fin(fogit(c,W)),1.);
}`});Je.add(new te(Ri,d0));Je.add(Object.assign(new te(new ei(100,24,16),new _e({side:Ee,depthWrite:!1,vertexShader:"varying vec3 W;void main(){W=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:hs+"varying vec3 W;void main(){vec3 d=normalize(W);vec3 c=mix(vec3(.86,.93,.92),vec3(.36,.66,.80),smoothstep(.0,.6,d.y));c+=vec3(1.,.8,.5)*pow(max(dot(d,SUN),0.),6.)*.5;gl_FragColor=vec4(fin(c),1.);}"})),{renderOrder:-1}));function Yl(i,t,e,n,s){let o=[],l=[],c=[];for(let u=0;u<=260;u++)for(let p=0;p<=26;p++){let _=Be(qn-.5,7.5,u/260),y=p/26*2-1,g=t*(1+.35*Pn(-10,-46,_)+.25*Dn(1,_*.2,e)),f=i+Math.sin(_*.11)*.5+y*g,b=0;for(let S=0;S<4;S++)er(f*.6+i*.4,_+S*1.1,ee),b=Math.max(b,ee.d-S*.12);let C=ee,T=b+e*(1-y*y*.8);er(f,_,ee);let A=T-ee.d;o.push(ee.x+ee.nx*A,_,ee.z+ee.nz*A),l.push(y,_)}for(let u=0;u<260;u++)for(let p=0;p<26;p++){let _=u*27+p;c.push(_,_+1,_+26+1,_+1,_+26+2,_+26+1)}let h=new be;h.setAttribute("position",new $t(o,3)),h.setAttribute("uv",new $t(l,2)),h.setIndex(c);let m=new te(h,new _e({transparent:!0,depthWrite:!1,side:Fe,uniforms:{t:Yn,fl:{value:uo},op:{value:n},wd:{value:t},sp:{value:s}},vertexShader:"varying vec3 W;varying vec2 q;void main(){W=position;q=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:hs+`
varying vec3 W;varying vec2 q;uniform sampler2D fl;uniform float op,wd,sp;
void main(){float y=q.y+t*sp;
 float a=texture2D(fl,vec2(q.x*wd*.16+.1,y*.035)).b,b=texture2D(fl,vec2(q.x*wd*.33+.6,y*.08+t*.12)).b,c=texture2D(fl,vec2(q.x*wd*.3,y*.15+t*.3)).g;
 float d=a*.55+b*.5+c*.25;float edge=1.-pow(abs(q.x),2.2);
 float al=smoothstep(.34,.92,d*(.55+.75*edge))*smoothstep(0.,.22,edge)*op*smoothstep(7.2,4.,q.y);
 al=max(al,smoothstep(-41.,-46.,q.y)*edge*.45*op);
 vec3 k=mix(vec3(.50,.72,.72),vec3(1.),smoothstep(.45,.95,d));
 float open=exp((min(W.y,2.)-2.)*.022);
 vec3 col=k*(vec3(.80,.95,.98)*open*.95+vec3(1.,.9,.72)*lit(W)*.75+vec3(.05,.2,.18));
 gl_FragColor=vec4(fin(fogit(col,W)),al);}`}));m.renderOrder=3,Je.add(m)}Yl(1.5,1.25,.55,.97,7.5);Yl(1.7,.7,.95,.65,9.5);Yl(-3.4,.22,.25,.6,6);var f0=new te(new Hn(44,50,1,1).rotateX(-Math.PI/2).translate(0,qn+.6,4),new _e({transparent:!0,uniforms:{t:Yn,wv:{value:mu},fl:{value:uo},rk:{value:pu}},vertexShader:"varying vec3 W;void main(){W=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:hs+`
varying vec3 W;uniform sampler2D wv,fl,rk;
void main(){vec2 p=W.xz;float r=distance(p,vec2(1.4,-12.4));
 vec2 n=(texture2D(wv,p*.09+t*vec2(.012,.02)).xy+texture2D(wv,p*.21-t*vec2(.02,.012)).xy-1.);
 vec2 dir=normalize(p-vec2(1.4,-12.4)+.001);n+=dir*sin(r*3.4-t*3.6)*.22*exp(-r*.22);
 vec3 N=normalize(vec3(n.x*.55,1.,n.y*.55));vec3 v=normalize(cameraPosition-W);
 float fr=.04+.96*pow(1.-max(dot(N,v),0.),5.);
 vec3 R=reflect(-v,N);
 float stone=texture2D(rk,p*.11+n*.05).b;
 float depth=smoothstep(3.,7.4,abs(W.x-sin((W.z+9.)*.13)*1.8*smoothstep(0.,10.,W.z+9.)));
 vec3 deep=mix(`+tr(Ln.deep)+","+tr(Ln.shal)+`*(.55+.6*stone),depth*.8);
 float ca=pow(texture2D(wv,p*.17+n*.06+t*.01).r*texture2D(wv,p*.14-t*.012).g*2.2,3.);
 deep+=vec3(.35,.9,.65)*ca*.22;
 vec3 refl=mix(vec3(.10,.26,.24)+vec3(.35,.30,.22)*texture2D(rk,R.xz*.8+p*.05).b*.7,vec3(.85,.95,.94),smoothstep(.70,.98,R.y+n.x*.25));
 vec3 c=mix(deep,refl,clamp(fr*1.5,0.,.85));
 c+=pow(max(dot(N,normalize(v+vec3(.0,.8,-.4))),0.),180.)*vec3(1.,.98,.9)*.9;
 float f=texture2D(fl,p*.16-dir*t*.09).g*.6+texture2D(fl,p*.4-dir*t*.16).r*.5;
 float foam=smoothstep(.52,.95,f+exp(-r*.42)*1.05-.12)*smoothstep(8.,1.,r);
 c=mix(c,vec3(.88,.98,.96),foam*.92);
 gl_FragColor=vec4(fin(fogit(c,W)),1.);}`}));Je.add(f0);{let i=[],t=[],e=wi?14:24;for(let p=0;p<e;p++){let _=p/e*6.283+Dn(p*1.7,2,1)*2,y=.45+.6*Math.abs(Dn(p*.9,5,1)*2),g=y*.8,f=.032,b=Math.cos(_),C=Math.sin(_),T=[[0,0,f*.5],[g*.42,y*.62,f],[g*.8,y*.72,f*.8],[g*1.15,y*.45,0]];for(let A=0;A<3;A++){let S=T[A],d=T[A+1],M=(R,N)=>[b*R[0]-C*R[2]*N,R[1],C*R[0]+b*R[2]*N];[M(S,-1),M(S,1),M(d,-1),M(S,1),M(d,1),M(d,-1)].forEach((R,N)=>{i.push(...R),t.push((N==0||N==1||N==3?A:A+1)/3)})}}let n=new be;n.setAttribute("position",new $t(i,3)),n.setAttribute("h",new $t(t,1));let s=[],r=Ri.attributes.normal.array,a=77,o=()=>(a=a*16807%2147483647)/2147483647;for(let p=0;p<9e4&&s.length<(wi?1e3:2600);p++){let _=o()*(nn+1)*(ci+1)|0,y=Ai[_*3+1],g=r[_*3+1],f=Pn(-7,5,y);y<-42||Ai[_*3+2]>9||g>.4-f*.22+o()*.34&&o()<.2+f*.5&&s.push([_,(.35+o()*.6)*(1+f*.35)])}let l=new Is(n,new _e({side:Fe,uniforms:{t:Yn},vertexShader:"attribute float h;varying float H,K;varying vec3 W;uniform float t;void main(){vec4 w=instanceMatrix*vec4(position,1.);float s=instanceMatrix[3].x*3.1+instanceMatrix[3].z;w.x+=sin(t*1.3+s)*.05*h;w.z+=cos(t*1.1+s)*.04*h;W=w.xyz;H=h;K=fract(sin(s*12.9)*437.5);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:hs+"varying float H,K;varying vec3 W;void main(){vec3 a=mix(vec3(.02,.05,.012),mix(vec3(.09,.19,.035),vec3(.26,.28,.06),K),H);float open=exp((min(W.y,4.)-4.)*.03);vec3 c=a*(vec3(.7,.9,.9)*open*.85+vec3(1.,.9,.6)*lit(W)*1.9+.05);gl_FragColor=vec4(fin(fogit(c,W)),1.);}"}),s.length),c=new Kt,h=new en,m=new U(0,1,0),u=new U;s.forEach(([p,_],y)=>{u.set(r[p*3],r[p*3+1]+.9,r[p*3+2]).normalize(),h.setFromUnitVectors(m,u),c.compose(new U(Ai[p*3],Ai[p*3+1]-.04,Ai[p*3+2]),h,new U(_,_,_)),l.setMatrixAt(y,c)}),l.frustumCulled=!1,Je.add(l)}var us=(i,t=0)=>new _e({uniforms:{t:Yn,c:{value:new Xt(...i)},g:{value:t}},vertexShader:"varying vec3 W,n;void main(){vec4 w=modelMatrix*vec4(position,1.);W=w.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:hs+"varying vec3 W,n;uniform vec3 c;uniform float g;void main(){vec3 N=normalize(n),v=normalize(cameraPosition-W);float open=exp((min(W.y,4.)-4.)*.02);vec3 k=c*(vec3(.75,.92,.95)*open*(.7+.3*N.y)+vec3(1.,.88,.66)*max(dot(N,SUN),0.)*(.5+lit(W)*1.6));k+=(pow(max(dot(N,normalize(v+vec3(-.3,.9,.4))),0.),40.)*g+pow(1.-max(dot(N,v),0.),3.)*.22)*vec3(.8,.95,.95)*open;gl_FragColor=vec4(fin(fogit(k,W)),1.);}"}),ze=new zn,gn=us([.035,.05,.06],.5),p0=us(Ln.gear,1.1),gu=us([.55,.33,.22],.1),fo=us([.75,.55,.1],.2),_u=us(Ln.gear,.3),Ie=(i,t,e,n,s)=>{let r=new U(...i),a=new U(...t),o=a.clone().sub(r),l=o.length(),c=new Qi(n,e,l,12),h=new te(c,s);h.position.copy(r).addScaledVector(o,.5),h.quaternion.setFromUnitVectors(new U(0,1,0),o.normalize()),ze.add(h),[[r,e],[a,n]].forEach(([m,u])=>{let p=new te(new ei(u,12,10),s);p.position.copy(m),ze.add(p)})};Ie([0,0,0],[0,.24,.1],.155,.15,gn);Ie([0,.24,.1],[0,.5,.17],.15,.175,gn);Ie([-.13,.52,.17],[.13,.52,.17],.085,.085,gn);Ie([0,.58,.17],[0,.66,.17],.06,.06,gu);{let i=new te(new ei(.105,18,14),gu);i.position.set(0,.74,.155),ze.add(i);let t=new te(new ei(.138,22,16,0,6.3,0,1.75),p0);t.position.set(0,.765,.165),t.rotation.x=.25,ze.add(t)}Ie([-.1,-.02,0],[-.17,.06,-.44],.095,.07,gn);Ie([-.17,.06,-.44],[-.21,-.3,-.72],.068,.05,gn);Ie([.1,-.02,0],[.2,-.1,-.42],.095,.07,gn);Ie([.2,-.1,-.42],[.24,-.52,-.66],.068,.05,gn);Ie([-.21,-.31,-.72],[-.22,-.2,-.84],.055,.05,fo);Ie([.24,-.53,-.66],[.25,-.44,-.79],.055,.05,fo);Ie([-.19,.5,.16],[-.22,.4,-.12],.06,.05,gn);Ie([-.22,.4,-.12],[-.02,.62,-.22],.048,.04,gn);Ie([-.02,.62,-.22],[0,.69,-.22],.045,.045,fo);Ie([.19,.5,.16],[.3,.22,.12],.06,.05,gn);Ie([.3,.22,.12],[.24,-.04,.1],.048,.04,gn);Ie([.24,-.04,.1],[.22,-.1,.08],.045,.045,fo);[[0,.02,0,.165],[0,.06,.02,.162]].forEach(([i,t,e,n])=>{let s=new te(new ji(n,.022,8,28),_u);s.position.set(i,t,e),s.rotation.x=Math.PI/2-.35,ze.add(s)});[-.1,.1].forEach(i=>{let t=new te(new ji(.1,.018,8,22),_u);t.position.set(i,-.02,-.09),t.rotation.y=0,ze.add(t)});ze.scale.setScalar(1.75);Je.add(ze);var Jl=us(Ln.rope,.2),iy=[new U,new U,new U,new U],su=-1.7,m0=i=>{let t=-9;for(let e=-2;e<9;e++)er(su,i+e*.45,ee),t=Math.max(t,ee.d);return er(su,i,ee),[ee.x+ee.nx*(t-ee.d),ee.z+ee.nz*(t-ee.d),ee.nx,ee.nz]},po=new te(new Qi(.035,.035,1,8),Jl),Zl=po.clone(),ru=(i,t,e)=>{let n=e.clone().sub(t);i.scale.set(1,n.length(),1),i.position.copy(t).addScaledVector(n,.5),i.quaternion.setFromUnitVectors(new U(0,1,0),n.normalize())};Jl.depthTest=!1;Jl.depthWrite=!1;po.renderOrder=1;Zl.renderOrder=1;ze.traverse(i=>i.renderOrder=2);Je.add(po,Zl);{let i=wi?70:150,t=[],e=[];for(let r=0;r<i;r++){let a=r<i*.6;t.push(1.4+Dn(r*3.3,1,1)*(a?7:12),a?qn+1+Math.abs(Dn(r*1.3,9,1))*7:Be(qn,2,r/i*1),-12+(a?Math.abs(Dn(r*2.1,4,4))*13:Dn(r*2.7,7,7)*4+1)),e.push(r*1.37%1,a?1:.55)}let n=new be;n.setAttribute("position",new $t(t,3)),n.setAttribute("k",new $t(e,2));let s=new Ls(n,new _e({transparent:!0,depthWrite:!1,uniforms:{t:Yn,fl:{value:uo},px:{value:1}},vertexShader:"attribute vec2 k;uniform float t,px;varying float a;varying vec2 r;void main(){float l=fract(k.x+t*.05);vec3 p=position;p.y+=l*3.;p.x+=sin(k.x*40.+t*.3)*.8;p.z+=l*2.5;a=sin(l*3.1416)*k.y;r=vec2(k.x*7.,k.x*3.);vec4 e=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*e;gl_PointSize=min(px*5.2*(.6+l)/-e.z,700.);}",fragmentShader:"precision highp float;uniform sampler2D fl;varying float a;varying vec2 r;void main(){vec2 c=gl_PointCoord-.5;float d=length(c);float n=texture2D(fl,gl_PointCoord*.35+r).r;gl_FragColor=vec4(.86,.96,.95,a*smoothstep(.5,.05,d)*n*.20);}"}));s.frustumCulled=!1,s.renderOrder=5,s.name="mist",Je.add(s),Je.mist=s}{let i=new te(new Hn(1,1),null);for(let t=0;t<4;t++){let e=1.2+t*.7,n=34,s=new Hn(e,n),r=new te(s,new _e({transparent:!0,depthWrite:!1,blending:Gs,side:Fe,uniforms:{t:Yn,i:{value:t}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;varying vec2 q;uniform float t,i;void main(){float e=smoothstep(0.,.5,q.x)*smoothstep(1.,.5,q.x);gl_FragColor=vec4(vec3(1.,.93,.72)*e*e*pow(q.y,1.6)*smoothstep(1.,.85,q.y)*(.13+.03*sin(t*.5+i*2.)),1.);}"}));r.position.set(-2.5+t*2.1,-9,-7+t*1.1),r.rotation.z=-.54,r.renderOrder=6,Je.add(r)}}var au=0,co=0,xu=0,vu=0,ho=0,Hl=0,g0=()=>{let i=hu.getBoundingClientRect();return Math.min(1,Math.max(0,-i.top/(i.height-innerHeight)))},Cn=new U,ou=new U,lu=new U;function yu(i){let t=In.aspect<.85,e=Be(5.6,qn+4.2,i),n=Pn(0,.16,i),s=Pn(.84,1,i);In.fov=t?64:48,In.updateProjectionMatrix();let r=t?.6:-1;In.position.set(r+Math.sin(i*7)*1*n+ho*.55,e+Hl*.3,Be(7.8,3.6,n)+Math.sin(i*5)*.8-s*.4);let a=(t?-.1:-1.7)+Math.sin(i*6+1)*.9*n,o=e-Be(7.4,1.6,n)-s*1.2;In.lookAt(a+ho*.3,o,-13);let l=Math.abs(Math.sin(i*46)),c=Math.max(qn+1.9,Be(5.6,qn+4.2,i)+Be(-6.6,-1.5,n)*(t?1.35:1)-s*.9),h=m0(c),m=1.25+l*.4;ze.position.set(h[0]+h[2]*m,c,h[1]+h[3]*m),ze.rotation.y=Math.atan2(h[2],h[3])+Math.sin(i*31)*.12,ze.rotation.x=-.06-l*.08,ze.updateMatrixWorld(),Cn.set(0,.05,-.2).applyMatrix4(ze.matrixWorld),ou.set(Cn.x+h[2]*.4,Cn.y+24,Cn.z+h[3]*.4-.5),ru(po,Cn,ou),Cn.set(.23,-.08,.08).applyMatrix4(ze.matrixWorld),lu.set(Cn.x+.15,Math.max(qn,Cn.y-14),Cn.z+.1),ru(Zl,Cn,lu)}function nr(){let i=Gl.clientWidth,t=Gl.clientHeight;cs.setPixelRatio(Math.min(devicePixelRatio||1,wi?1.6:1.75,Math.sqrt(145e4/(i*t)))*js),cs.setSize(i,t,!1),In.aspect=i/t,i/t>.85?In.setViewOffset(i,t,-i*.13,0,i,t):In.clearViewOffset(),Je.mist.material.uniforms.px.value=t*cs.getPixelRatio()}function mo(){yu(co),cs.render(Je,In)}addEventListener("resize",()=>{nr(),mo()});addEventListener("pointermove",i=>{i.pointerType==="mouse"&&(xu=i.clientX/innerWidth*2-1,vu=1-i.clientY/innerHeight*2)},{passive:!0});nr();var lo=0,zl=0,cu=0;function Mu(i){requestAnimationFrame(Mu);let t=Math.min(.05,(i-lo)/1e3),e=i-lo;if(lo=i,hu.getBoundingClientRect().bottom<-40||document.hidden)return;kl||(Yn.value+=t),au=g0();let n=kl?1:1-Math.exp(-t*5.5);if(co+=(au-co)*n,ho+=(xu-ho)*n*.4,Hl+=(vu-Hl)*n*.4,mo(),!oo&&cu++>12&&(zl+=e,cu%40===0)){let s=zl/40;zl=0,s>27?Bl&&s>Bl*.85?(js=Math.min(1,js/.72),oo=1,nr()):js>.55?(Bl=s,js*=.72,nr()):oo=1:oo=1}ql>=3&&document.documentElement.classList.add("ready")}if(Wl)window.shot=(i,t=3)=>(Yn.value=t,co=i,nr(),mo(),ql);else{let i=()=>requestAnimationFrame(t=>{lo=t,Mu(t)});yu(0),cs.compileAsync(Je,In).then(i,i)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
