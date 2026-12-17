(()=>{var Ns={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Us={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Lf=0,cu=1,Df=2;var or=1,Nf=2,io=3,os=0,bn=1,Le=2,as=0,so=1,an=2,hu=3,uu=4,rc=5;var ar=100,Uf=101,Ff=102,Of=103,Bf=104,zf=200,ro=201,Hf=202,kf=203,du=204,pa=205,Gf=206,Vf=207,Wf=208,Xf=209,qf=210,Yf=211,$f=212,Zf=213,Jf=214,Sl=0,bl=1,El=2,kr=3,Tl=4,wl=5,Al=6,Rl=7,oc=0,Kf=1,jf=2,Bi=0,fu=1,pu=2,mu=3,ma=4,gu=5,_u=6,xu=7;var yu=300,lr=301,oo=302,ao=303,ac=304,ts=1e3,mi=1001,Gr=1002,xn=1003,Qf=1004;var ga=1005;var We=1006,lc=1007;var Jn=1008;var Kn=1009,vu=1010,Mu=1011,lo=1012,cc=1013,Pi=1014,qn=1015,ze=1016,hc=1017,uc=1018,ls=1020,Su=35902,bu=35899,Eu=1021,Tu=1022,ci=1023,es=1026,Ii=1027,dc=1028,fc=1029,Fs=1030,pc=1031;var mc=1033,_a=33776,xa=33777,ya=33778,va=33779,gc=35840,_c=35841,xc=35842,yc=35843,vc=36196,Mc=37492,Sc=37496,bc=37488,Ec=37489,Ma=37490,Tc=37491,wc=37808,Ac=37809,Rc=37810,Cc=37811,Pc=37812,Ic=37813,Lc=37814,Dc=37815,Nc=37816,Uc=37817,Fc=37818,Oc=37819,Bc=37820,zc=37821,Hc=36492,kc=36494,Gc=36495,Vc=36283,Wc=36284,Sa=36285,Xc=36286;var Uo=2300,Cl=2301,vl=2302,Jh=2303,Kh=2400,jh=2401,Qh=2402;var tp=3200;var ba=0,ep=1,jn="",rn="srgb",Ks="srgb-linear",Fo="linear",Re="srgb";var Ml=7680,wu=7681;var Au=514;var np=519,ip=512,sp=513,rp=514,Ru=515,op=516,ap=517,Cu=518,Pu=519,Iu=35044;var Lu="300 es",gi=2e3,Vr=2001;function C0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function P0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lp(){let i=Wr("canvas");return i.style.display="block",i}var Xd={},Xr=null;function Oo(...i){let t="THREE."+i.shift();Xr?Xr("log",t,...i):console.log(t,...i)}function cp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=cp(i);let t="THREE."+i.shift();if(Xr)Xr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=cp(i);let t="THREE."+i.shift();if(Xr)Xr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Js(...i){let t=i.join(" ");t in Xd||(Xd[t]=!0,se(...i))}function hp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var up={[Sl]:Sl,[El]:Al,[Tl]:Tl,[kr]:wl,[bl]:bl,[Al]:El,[Rl]:Rl,[wl]:kr},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qd=1234567,Br=Math.PI/180,js=180/Math.PI;function cs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function Du(i,t){return(i%t+t)%t}function I0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function L0(i,t,e){return i!==t?(e-i)/(t-i):0}function Lo(i,t,e){return(1-e)*i+e*t}function D0(i,t,e,n){return Lo(i,t,1-Math.exp(-e*n))}function N0(i,t=1){return t-Math.abs(Du(i,t*2)-t)}function U0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function F0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function O0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function B0(i,t){return i+Math.random()*(t-i)}function z0(i){return i*(.5-Math.random())}function H0(i){i!==void 0&&(qd=i);let t=qd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function k0(i){return i*Br}function G0(i){return i*js}function V0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function W0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function X0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uu(i,t){if(t.constructor===Float32Array)return i;let e=qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Fu(i,t){if(t.constructor===Float32Array)return i;let e=qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Yc={DEG2RAD:Br,RAD2DEG:js,generateUUID:cs,clamp:fe,euclideanModulo:Du,mapLinear:I0,inverseLerp:L0,lerp:Lo,damp:D0,pingpong:N0,smoothstep:U0,smootherstep:F0,randInt:O0,randFloat:B0,randFloatSpread:z0,seededRandom:H0,degToRad:k0,radToDeg:G0,isPowerOfTwo:V0,ceilPowerOfTwo:W0,floorPowerOfTwo:Nu,setQuaternionFromProperEuler:X0,normalize:Fu,denormalize:Uu},Gu=class Gu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gu.prototype.isVector2=!0;var pt=Gu,Wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],S=r[o+3];if(u!==S||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*S;m<0&&(d=-d,f=-f,g=-g,S=-S,m=-m);let p=1-a;if(m<.9995){let v=Math.acos(m),E=Math.sin(v);p=Math.sin(p*v)/E,a=Math.sin(a*v)/E,l=l*p+d*a,c=c*p+f*a,h=h*p+g*a,u=u*p+S*a}else{l=l*p+d*a,c=c*p+f*a,h=h*p+g*a,u=u*p+S*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vu=class Vu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Eh.copy(this).projectOnVector(t),this.sub(Eh)}reflect(t){return this.sub(Eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vu.prototype.isVector3=!0;var U=Vu,Eh=new U,Yd=new Wn,Wu=class Wu{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],S=s[0],m=s[3],p=s[6],v=s[1],E=s[4],x=s[7],b=s[2],M=s[5],_=s[8];return r[0]=o*S+a*v+l*b,r[3]=o*m+a*E+l*M,r[6]=o*p+a*x+l*_,r[1]=c*S+h*v+u*b,r[4]=c*m+h*E+u*M,r[7]=c*p+h*x+u*_,r[2]=d*S+f*v+g*b,r[5]=d*m+f*E+g*M,r[8]=d*p+f*x+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return t[0]=u*S,t[1]=(s*c-h*n)*S,t[2]=(a*n-s*o)*S,t[3]=d*S,t[4]=(h*e-s*l)*S,t[5]=(s*r-a*e)*S,t[6]=f*S,t[7]=(n*l-c*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Js("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(t,e)),this}rotate(t){return Js("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-t)),this}translate(t,e){return Js("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Wu.prototype.isMatrix3=!0;var ae=Wu,Th=new ae,$d=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zd=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function q0(){let i={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?Fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ks]:{primaries:t,whitePoint:n,transfer:Fo,toXYZ:$d,fromXYZ:Zd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:$d,fromXYZ:Zd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var Me=q0();function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yr,Pl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{yr===void 0&&(yr=Wr("canvas")),yr.width=t.width,yr.height=t.height;let s=yr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=yr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qi(e[n]/255)*255):e[n]=Qi(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Y0=0,qr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wh(s[o].image)):r.push(wh(s[o]))}else r=wh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var $0=0,Ah=new U,Ln=class i extends Ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=mi,s=mi,r=We,o=Jn,a=ci,l=Kn,c=i.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=cs(),this.name="",this.source=new qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ts:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case Gr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ts:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case Gr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=yu;Ln.DEFAULT_ANISOTROPY=1;var Xu=class Xu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],S=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,x=(f+1)/2,b=(p+1)/2,M=(h+d)/4,_=(u+S)/4,y=(g+m)/4;return E>x&&E>b?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=M/n,r=_/n):x>b?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=y/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-S)*(u-S)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-S)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xu.prototype.isVector4=!0;var Ce=Xu,Il=class extends Ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ye=class extends Il{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Bo=class extends Ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ll=class extends Ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var sc=class sc{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,S,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,S,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=S,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vr.setFromMatrixColumn(t,0).length(),r=1/vr.setFromMatrixColumn(t,1).length(),o=1/vr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,S=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-S*c,e[9]=-a*l,e[2]=S-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,S=c*u;e[0]=d+S*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=S+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,S=c*u;e[0]=d-S*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=S-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,S=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+S,e[1]=l*u,e[5]=S*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,S=a*c;e[0]=l*h,e[4]=S-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-S*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,S=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+S,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=S*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Z0,t,J0)}lookAt(t,e,n){let s=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Ss.crossVectors(n,ii),Ss.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Ss.crossVectors(n,ii)),Ss.normalize(),Va.crossVectors(ii,Ss),s[0]=Ss.x,s[4]=Va.x,s[8]=ii.x,s[1]=Ss.y,s[5]=Va.y,s[9]=ii.y,s[2]=Ss.z,s[6]=Va.z,s[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],S=n[6],m=n[10],p=n[14],v=n[3],E=n[7],x=n[11],b=n[15],M=s[0],_=s[4],y=s[8],R=s[12],A=s[1],L=s[5],N=s[9],O=s[13],D=s[2],k=s[6],z=s[10],H=s[14],tt=s[3],Y=s[7],F=s[11],G=s[15];return r[0]=o*M+a*A+l*D+c*tt,r[4]=o*_+a*L+l*k+c*Y,r[8]=o*y+a*N+l*z+c*F,r[12]=o*R+a*O+l*H+c*G,r[1]=h*M+u*A+d*D+f*tt,r[5]=h*_+u*L+d*k+f*Y,r[9]=h*y+u*N+d*z+f*F,r[13]=h*R+u*O+d*H+f*G,r[2]=g*M+S*A+m*D+p*tt,r[6]=g*_+S*L+m*k+p*Y,r[10]=g*y+S*N+m*z+p*F,r[14]=g*R+S*O+m*H+p*G,r[3]=v*M+E*A+x*D+b*tt,r[7]=v*_+E*L+x*k+b*Y,r[11]=v*y+E*N+x*z+b*F,r[15]=v*R+E*O+x*H+b*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],S=t[7],m=t[11],p=t[15],v=l*f-c*d,E=a*f-c*u,x=a*d-l*u,b=o*f-c*h,M=o*d-l*h,_=o*u-a*h;return e*(S*v-m*E+p*x)-n*(g*v-m*b+p*M)+s*(g*E-S*b+p*_)-r*(g*x-S*M+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],S=t[13],m=t[14],p=t[15],v=e*a-n*o,E=e*l-s*o,x=e*c-r*o,b=n*l-s*a,M=n*c-r*a,_=s*c-r*l,y=h*S-u*g,R=h*m-d*g,A=h*p-f*g,L=u*m-d*S,N=u*p-f*S,O=d*p-f*m,D=v*O-E*N+x*L+b*A-M*R+_*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return t[0]=(a*O-l*N+c*L)*k,t[1]=(s*N-n*O-r*L)*k,t[2]=(S*_-m*M+p*b)*k,t[3]=(d*M-u*_-f*b)*k,t[4]=(l*A-o*O-c*R)*k,t[5]=(e*O-s*A+r*R)*k,t[6]=(m*x-g*_-p*E)*k,t[7]=(h*_-d*x+f*E)*k,t[8]=(o*N-a*A+c*y)*k,t[9]=(n*A-e*N-r*y)*k,t[10]=(g*M-S*x+p*v)*k,t[11]=(u*x-h*M-f*v)*k,t[12]=(a*R-o*L-l*y)*k,t[13]=(e*L-n*R+s*y)*k,t[14]=(S*E-g*b-m*v)*k,t[15]=(h*b-u*E+d*v)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,S=o*h,m=o*u,p=a*u,v=l*c,E=l*h,x=l*u,b=n.x,M=n.y,_=n.z;return s[0]=(1-(S+p))*b,s[1]=(f+x)*b,s[2]=(g-E)*b,s[3]=0,s[4]=(f-x)*M,s[5]=(1-(d+p))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(g+E)*_,s[9]=(m-v)*_,s[10]=(1-(d+S))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=vr.set(s[0],s[1],s[2]).length(),a=vr.set(s[4],s[5],s[6]).length(),l=vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ei.copy(this);let c=1/o,h=1/a,u=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,e.setFromRotationMatrix(Ei),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=gi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,S;if(l)g=r/(o-r),S=o*r/(o-r);else if(a===gi)g=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Vr)g=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=gi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,S;if(l)g=1/(o-r),S=o/(o-r);else if(a===gi)g=-2/(o-r),S=-(o+r)/(o-r);else if(a===Vr)g=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};sc.prototype.isMatrix4=!0;var he=sc,vr=new U,Ei=new he,Z0=new U(0,0,0),J0=new U(1,1,1),Ss=new U,Va=new U,ii=new U,Jd=new he,Kd=new Wn,_i=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kd.setFromEuler(this),this.setFromQuaternion(Kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var zo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},K0=0,jd=new U,Mr=new Wn,qi=new he,Wa=new U,Mo=new U,j0=new U,Q0=new Wn,Qd=new U(1,0,0),tf=new U(0,1,0),ef=new U(0,0,1),nf={type:"added"},tg={type:"removed"},Sr={type:"childadded",child:null},Rh={type:"childremoved",child:null},$e=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new _i,n=new Wn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new ae}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.premultiply(Mr),this}rotateX(t){return this.rotateOnAxis(Qd,t)}rotateY(t){return this.rotateOnAxis(tf,t)}rotateZ(t){return this.rotateOnAxis(ef,t)}translateOnAxis(t,e){return jd.copy(t).applyQuaternion(this.quaternion),this.position.add(jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qd,t)}translateY(t){return this.translateOnAxis(tf,t)}translateZ(t){return this.translateOnAxis(ef,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wa.copy(t):Wa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Mo,Wa,this.up):qi.lookAt(Wa,Mo,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(qi),this.quaternion.premultiply(Mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nf),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tg),Rh.child=t,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nf),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,t,j0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,Q0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$e.DEFAULT_UP=new U(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ne=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},eg={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let S of t.hand.values()){let m=e.getJointPose(S,n),p=this._getHandJoint(c,S);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(eg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function Ch(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=Du(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ch(o,r,t+1/3),this.g=Ch(o,r,t),this.b=Ch(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=dp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Me.workingToColorSpace(In.copy(this),t),Math.round(fe(In.r*255,0,255))*65536+Math.round(fe(In.g*255,0,255))*256+Math.round(fe(In.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=rn){Me.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bs),this.setHSL(bs.h+t,bs.s+e,bs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bs),t.getHSL(Xa);let n=Lo(bs.h,Xa.h,e),s=Lo(bs.s,Xa.s,e),r=Lo(bs.l,Xa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new jt;jt.NAMES=dp;var As=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ti=new U,Yi=new U,Ph=new U,$i=new U,br=new U,Er=new U,sf=new U,Ih=new U,Lh=new U,Dh=new U,Nh=new Ce,Uh=new Ce,Fh=new Ce,Ui=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ti.subVectors(t,e),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ti.subVectors(s,e),Yi.subVectors(n,e),Ph.subVectors(t,e);let o=Ti.dot(Ti),a=Ti.dot(Yi),l=Ti.dot(Ph),c=Yi.dot(Yi),h=Yi.dot(Ph),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Nh.setScalar(0),Uh.setScalar(0),Fh.setScalar(0),Nh.fromBufferAttribute(t,e),Uh.fromBufferAttribute(t,n),Fh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Nh,r.x),o.addScaledVector(Uh,r.y),o.addScaledVector(Fh,r.z),o}static isFrontFacing(t,e,n,s){return Ti.subVectors(n,e),Yi.subVectors(t,e),Ti.cross(Yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),Ti.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;br.subVectors(s,n),Er.subVectors(r,n),Ih.subVectors(t,n);let l=br.dot(Ih),c=Er.dot(Ih);if(l<=0&&c<=0)return e.copy(n);Lh.subVectors(t,s);let h=br.dot(Lh),u=Er.dot(Lh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(br,o);Dh.subVectors(t,r);let f=br.dot(Dh),g=Er.dot(Dh);if(g>=0&&f<=g)return e.copy(r);let S=f*c-l*g;if(S<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Er,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return sf.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(sf,a);let p=1/(m+S+d);return o=S*p,a=d*p,e.copy(n).addScaledVector(br,o).addScaledVector(Er,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wi):wi.fromBufferAttribute(r,o),wi.applyMatrix4(t.matrixWorld),this.expandByPoint(wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(t.matrixWorld),this.union(qa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wi),wi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(So),Ya.subVectors(this.max,So),Tr.subVectors(t.a,So),wr.subVectors(t.b,So),Ar.subVectors(t.c,So),Es.subVectors(wr,Tr),Ts.subVectors(Ar,wr),Xs.subVectors(Tr,Ar);let e=[0,-Es.z,Es.y,0,-Ts.z,Ts.y,0,-Xs.z,Xs.y,Es.z,0,-Es.x,Ts.z,0,-Ts.x,Xs.z,0,-Xs.x,-Es.y,Es.x,0,-Ts.y,Ts.x,0,-Xs.y,Xs.x,0];return!Oh(e,Tr,wr,Ar,Ya)||(e=[1,0,0,0,1,0,0,0,1],!Oh(e,Tr,wr,Ar,Ya))?!1:($a.crossVectors(Es,Ts),e=[$a.x,$a.y,$a.z],Oh(e,Tr,wr,Ar,Ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zi=[new U,new U,new U,new U,new U,new U,new U,new U],wi=new U,qa=new xi,Tr=new U,wr=new U,Ar=new U,Es=new U,Ts=new U,Xs=new U,So=new U,Ya=new U,$a=new U,qs=new U;function Oh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qs.fromArray(i,r);let a=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),l=t.dot(qs),c=e.dot(qs),h=n.dot(qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ji=ng();function ng(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function ig(i){Math.abs(i)>65504&&se("DataUtils.toHalfFloat(): Value out of range."),i=fe(i,-65504,65504),ji.floatView[0]=i;let t=ji.uint32View[0],e=t>>23&511;return ji.baseTable[e]+((t&8388607)>>ji.shiftTable[e])}function sg(i){let t=i>>10;return ji.uint32View[0]=ji.mantissaTable[ji.offsetTable[t]+(i&1023)]+ji.exponentTable[t],ji.floatView[0]}var Ri=class{static toHalfFloat(t){return ig(t)}static fromHalfFloat(t){return sg(t)}},je=new U,Za=new pt,rg=0,tn=class extends Ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Iu,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=t!==void 0?qc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Za.fromBufferAttribute(this,e),Za.applyMatrix3(t),this.setXY(e,Za.x,Za.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Uu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fu(t,this.array)}};var Ho=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ko=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},og=new xi,bo=new U,Bh=new U,ns=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):og.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bo.subVectors(t,this.center);let e=bo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(bo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bo.copy(t.center).add(Bh)),this.expandByPoint(bo.copy(t.center).sub(Bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ag=0,pi=new he,zh=new $e,Rr=new U,si=new xi,Eo=new xi,_n=new U,Se=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(C0(t)?ko:Ho)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,n){return pi.makeTranslation(t,e,n),this.applyMatrix4(pi),this}scale(t,e,n){return pi.makeScale(t,e,n),this.applyMatrix4(pi),this}lookAt(t){return zh.lookAt(t),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Eo.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(si.min,Eo.min),si.expandByPoint(_n),_n.addVectors(si.max,Eo.max),si.expandByPoint(_n)):(si.expandByPoint(Eo.min),si.expandByPoint(Eo.max))}si.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)_n.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(_n));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)_n.fromBufferAttribute(a,c),l&&(Rr.fromBufferAttribute(t,c),_n.add(Rr)),s=Math.max(s,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new U,l[R]=new U;let h=new U,u=new U,d=new U,f=new pt,g=new pt,S=new pt,m=new U,p=new U;function v(R,A,L){c[R]=c[A]=c[L]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,R),g.fromBufferAttribute(r,A),S.fromBufferAttribute(r,L),u.sub(h),d.sub(h),g.sub(f),S.sub(f);let N=1/(g.x*S.y-S.x*g.y);isFinite(N)&&(m.copy(u).multiplyScalar(S.y).addScaledVector(d,-g.y).multiplyScalar(N),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-S.x).multiplyScalar(N),a[R].add(m),a[A].add(m),a[L].add(m),l[R].add(p),l[A].add(p),l[L].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let R=0,A=E.length;R<A;++R){let L=E[R],N=L.start,O=L.count;for(let D=N,k=N+O;D<k;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let x=new U,b=new U,M=new U,_=new U;function y(R){M.fromBufferAttribute(s,R),_.copy(M);let A=a[R];x.copy(A),x.sub(M.multiplyScalar(M.dot(A))).normalize(),b.crossVectors(_,A);let N=b.dot(l[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,N)}for(let R=0,A=n.count;R<A;++R)c[R]&&y(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),S=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let S=0,m=l.length;S<m;S++){a.isInterleavedBufferAttribute?f=l[S]*a.data.stride+a.offset:f=l[S]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new tn(d,h,u)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Go=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Iu,this.updateRanges=[],this.version=0,this.uuid=cs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=rf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=rf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function rf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=cs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Vn=new U,$r=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?qc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix4(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyNormalMatrix(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.transformDirection(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Oo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Oo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Uu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fu(t,this.data.array)}},Hh=new U,lg=new U,cg=new ae,Sn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Hh.subVectors(n,e).cross(lg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Hh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cg.getNormalMatrix(t),s=this.coplanarPoint(Hh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hg=0,yi=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=so,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=du,this.blendDst=pa,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=np,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ml,this.stencilZFail=Ml,this.stencilZPass=Ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Sn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Zr=class extends yi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cr,To=new U,Pr=new U,Ir=new U,Lr=new pt,wo=new pt,fp=new he,Ja=new U,Ao=new U,Ka=new U,of=new pt,kh=new pt,af=new pt,Vo=class extends $e{constructor(t=new Zr){if(super(),this.isSprite=!0,this.type="Sprite",Cr===void 0){Cr=new Se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Go(e,5);Cr.setIndex([0,1,2,0,2,3]),Cr.setAttribute("position",new $r(n,3,0,!1)),Cr.setAttribute("uv",new $r(n,2,3,!1))}this.geometry=Cr,this.material=t,this.center=new pt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&re('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pr.setFromMatrixScale(this.matrixWorld),fp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ir.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pr.multiplyScalar(-Ir.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ja(Ja.set(-.5,-.5,0),Ir,o,Pr,s,r),ja(Ao.set(.5,-.5,0),Ir,o,Pr,s,r),ja(Ka.set(.5,.5,0),Ir,o,Pr,s,r),of.set(0,0),kh.set(1,0),af.set(1,1);let a=t.ray.intersectTriangle(Ja,Ao,Ka,!1,To);if(a===null&&(ja(Ao.set(-.5,.5,0),Ir,o,Pr,s,r),kh.set(0,1),a=t.ray.intersectTriangle(Ja,Ka,Ao,!1,To),a===null))return;let l=t.ray.origin.distanceTo(To);l<t.near||l>t.far||e.push({distance:l,point:To.clone(),uv:Ui.getInterpolation(To,Ja,Ao,Ka,of,kh,af,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function ja(i,t,e,n,s,r){Lr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(wo.x=r*Lr.x-s*Lr.y,wo.y=s*Lr.x+r*Lr.y):wo.copy(Lr),i.copy(t),i.x+=wo.x,i.y+=wo.y,i.applyMatrix4(fp)}var Ji=new U,Gh=new U,Qa=new U,tl=new U,Qs=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gh.copy(t).add(e).multiplyScalar(.5),Qa.copy(e).sub(t).normalize(),tl.copy(this.origin).sub(Gh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qa),a=tl.dot(this.direction),l=-tl.dot(Qa),c=tl.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let S=1/h;u*=S,d*=S,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Gh).addScaledVector(Qa,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ji.subVectors(t.center,this.origin);let n=Ji.dot(this.direction),s=Ji.dot(Ji)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,g=e.x-o.x,S=e.y-o.y,m=e.z-o.z,p=n.x-o.x,v=n.y-o.y,E=n.z-o.z,x=Math.abs(l),b=Math.abs(c),M=Math.abs(h),_,y,R,A,L,N,O,D,k,z,H,tt;if(x>=b&&x>=M?(R=l,N=u,k=g,tt=p,l>=0?(_=c,y=h,A=d,L=f,O=S,D=m,z=v,H=E):(_=h,y=c,A=f,L=d,O=m,D=S,z=E,H=v)):b>=M?(R=c,N=d,k=S,tt=v,c>=0?(_=h,y=l,A=f,L=u,O=m,D=g,z=E,H=p):(_=l,y=h,A=u,L=f,O=g,D=m,z=p,H=E)):(R=h,N=f,k=m,tt=E,h>=0?(_=l,y=c,A=u,L=d,O=g,D=S,z=p,H=v):(_=c,y=l,A=d,L=u,O=S,D=g,z=v,H=p)),R===0)return null;let Y=_/R,F=y/R,G=1/R,Z=A-Y*N,gt=L-F*N,V=O-Y*k,Et=D-F*k,K=z-Y*tt,_t=H-F*tt,ot=K*Et-_t*V,Pt=Z*_t-gt*K,Ut=V*gt-Et*Z;if(s){if(ot<0||Pt<0||Ut<0)return null}else if((ot<0||Pt<0||Ut<0)&&(ot>0||Pt>0||Ut>0))return null;let Nt=ot+Pt+Ut;if(Nt===0)return null;let Ht=G*(ot*N+Pt*k+Ut*tt);return(Nt>0?Ht<0:Ht>0)?null:this.at(Ht/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class extends yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lf=new he,Ys=new Qs,el=new ns,cf=new U,nl=new U,il=new U,sl=new U,Vh=new U,rl=new U,hf=new U,ol=new U,qt=class extends $e{constructor(t=new Se,e=new le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){rl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Vh.fromBufferAttribute(u,t),o?rl.addScaledVector(Vh,h):rl.addScaledVector(Vh.sub(e),h))}e.add(rl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),Ys.copy(t.ray).recast(t.near),!(el.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(el,cf)===null||Ys.origin.distanceToSquared(cf)>(t.far-t.near)**2))&&(lf.copy(r).invert(),Ys.copy(t.ray).applyMatrix4(lf),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ys)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,S=d.length;g<S;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,b=E;x<b;x+=3){let M=a.getX(x),_=a.getX(x+1),y=a.getX(x+2);s=al(this,p,t,n,c,h,u,M,_,y),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),S=Math.min(a.count,f.start+f.count);for(let m=g,p=S;m<p;m+=3){let v=a.getX(m),E=a.getX(m+1),x=a.getX(m+2);s=al(this,o,t,n,c,h,u,v,E,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,S=d.length;g<S;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,b=E;x<b;x+=3){let M=x,_=x+1,y=x+2;s=al(this,p,t,n,c,h,u,M,_,y),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let m=g,p=S;m<p;m+=3){let v=m,E=m+1,x=m+2;s=al(this,o,t,n,c,h,u,v,E,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ug(i,t,e,n,s,r,o,a){let l;if(t.side===bn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===os,a),l===null)return null;ol.copy(a),ol.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ol);return c<e.near||c>e.far?null:{distance:c,point:ol.clone(),object:i}}function al(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,nl),i.getVertexPosition(l,il),i.getVertexPosition(c,sl);let h=ug(i,t,e,n,nl,il,sl,hf);if(h){let u=new U;Ui.getBarycoord(hf,nl,il,sl,u),s&&(h.uv=Ui.getInterpolatedAttribute(s,a,l,c,u,new pt)),r&&(h.uv1=Ui.getInterpolatedAttribute(r,a,l,c,u,new pt)),o&&(h.normal=Ui.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};Ui.getNormal(nl,il,sl,d.normal),h.face=d,h.barycoord=u}return h}var is=class extends Ln{constructor(t=null,e=1,n=1,s,r,o,a,l,c=xn,h=xn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jr=class extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Dr=new he,uf=new he,ll=[],df=new xi,dg=new he,Ro=new qt,Co=new ns,tr=class extends qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Dr),df.copy(t.boundingBox).applyMatrix4(Dr),this.boundingBox.union(df)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Dr),Co.copy(t.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Co)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(n),t.ray.intersectsSphere(Co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),uf.multiplyMatrices(n,Dr),Ro.matrixWorld=uf,Ro.raycast(t,ll);for(let o=0,a=ll.length;o<a;o++){let l=ll[o];l.instanceId=r,l.object=this,e.push(l)}ll.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new is(new Float32Array(s*this.count),s,this.count,dc,qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$s=new ns,fg=new pt(.5,.5),cl=new U,Rs=class{constructor(t=new Sn,e=new Sn,n=new Sn,s=new Sn,r=new Sn,o=new Sn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],S=r[9],m=r[10],p=r[11],v=r[12],E=r[13],x=r[14],b=r[15];if(s[0].setComponents(c-o,f-h,p-g,b-v).normalize(),s[1].setComponents(c+o,f+h,p+g,b+v).normalize(),s[2].setComponents(c+a,f+u,p+S,b+E).normalize(),s[3].setComponents(c-a,f-u,p-S,b-E).normalize(),n)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,f-d,p-m,b-x).normalize();else if(s[4].setComponents(c-l,f-d,p-m,b-x).normalize(),e===gi)s[5].setComponents(c+l,f+d,p+m,b+x).normalize();else if(e===Vr)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(t){$s.center.set(0,0,0);let e=fg.distanceTo(t.center);return $s.radius=.7071067811865476+e,$s.applyMatrix4(t.matrixWorld),this.intersectsSphere($s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(cl.x=s.normal.x>0?t.max.x:t.min.x,cl.y=s.normal.y>0?t.max.y:t.min.y,cl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(cl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ff=new he,Dl=class i{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ff.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Rs),n[s].setFromProjectionMatrix(ff,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Rs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var er=class extends yi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Nl=new U,Ul=new U,pf=new he,Po=new Qs,hl=new ns,Wh=new U,mf=new U,Fl=class extends $e{constructor(t=new Se,e=new er){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Nl.fromBufferAttribute(e,s-1),Ul.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Nl.distanceTo(Ul);t.setAttribute("lineDistance",new Jt(n,1))}else se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,t.ray.intersectsSphere(hl)===!1)return;pf.copy(s).invert(),Po.copy(t.ray).applyMatrix4(pf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let S=f,m=g-1;S<m;S+=c){let p=h.getX(S),v=h.getX(S+1),E=ul(this,t,Po,l,p,v,S);E&&e.push(E)}if(this.isLineLoop){let S=h.getX(g-1),m=h.getX(f),p=ul(this,t,Po,l,S,m,g-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let S=f,m=g-1;S<m;S+=c){let p=ul(this,t,Po,l,S,S+1,S);p&&e.push(p)}if(this.isLineLoop){let S=ul(this,t,Po,l,g-1,f,g-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ul(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Nl.fromBufferAttribute(a,s),Ul.fromBufferAttribute(a,r),e.distanceSqToSegment(Nl,Ul,Wh,mf)>n)return;Wh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Wh);if(!(c<t.near||c>t.far))return{distance:c,point:mf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var gf=new U,_f=new U,nr=class extends Fl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)gf.fromBufferAttribute(e,s),_f.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gf.distanceTo(_f);t.setAttribute("lineDistance",new Jt(n,1))}else se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Wo=class extends Ln{constructor(t=[],e=lr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xo=class extends Ln{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends Ln{constructor(t,e,n=Pi,s,r,o,a=xn,l=xn,c,h=es,u=1){if(h!==es&&h!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qo=class extends Ci{constructor(t,e=Pi,n=lr,s,r,o=xn,a=xn,l,c=es){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Yo=class extends Ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},on=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2));function g(S,m,p,v,E,x,b,M,_,y,R){let A=x/_,L=b/y,N=x/2,O=b/2,D=M/2,k=_+1,z=y+1,H=0,tt=0,Y=new U;for(let F=0;F<z;F++){let G=F*L-O;for(let Z=0;Z<k;Z++){let gt=Z*A-N;Y[S]=gt*v,Y[m]=G*E,Y[p]=D,c.push(Y.x,Y.y,Y.z),Y[S]=0,Y[m]=0,Y[p]=M>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Z/_),u.push(1-F/y),H+=1}}for(let F=0;F<y;F++)for(let G=0;G<_;G++){let Z=d+G+k*F,gt=d+G+k*(F+1),V=d+(G+1)+k*(F+1),Et=d+(G+1)+k*F;l.push(Z,gt,Et),l.push(gt,V,Et),tt+=6}a.addGroup(f,tt,R),f+=tt,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Fi=class i extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,h=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Dn=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,S=[],m=n/2,p=0;v(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(f,2));function v(){let x=new U,b=new U,M=0,_=(e-t)/n;for(let y=0;y<=r;y++){let R=[],A=y/r,L=A*(e-t)+t;for(let N=0;N<=s;N++){let O=N/s,D=O*l+a,k=Math.sin(D),z=Math.cos(D);b.x=L*k,b.y=-A*n+m,b.z=L*z,u.push(b.x,b.y,b.z),x.set(k,_,z).normalize(),d.push(x.x,x.y,x.z),f.push(O,1-A),R.push(g++)}S.push(R)}for(let y=0;y<s;y++)for(let R=0;R<r;R++){let A=S[R][y],L=S[R+1][y],N=S[R+1][y+1],O=S[R][y+1];(t>0||R!==0)&&(h.push(A,L,O),M+=3),(e>0||R!==r-1)&&(h.push(L,N,O),M+=3)}c.addGroup(p,M,0),p+=M}function E(x){let b=g,M=new pt,_=new U,y=0,R=x===!0?t:e,A=x===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),g++;let L=g;for(let N=0;N<=s;N++){let D=N/s*l+a,k=Math.cos(D),z=Math.sin(D);_.x=R*z,_.y=m*A,_.z=R*k,u.push(_.x,_.y,_.z),d.push(0,A,0),M.x=k*.5+.5,M.y=z*.5*A+.5,f.push(M.x,M.y),g++}for(let N=0;N<s;N++){let O=b+N,D=L+N;x===!0?h.push(D,D+1,O):h.push(D+1,D,O),y+=3}c.addGroup(p,y,x===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ol=class i extends Se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let E=new U,x=new U,b=new U;for(let M=0;M<e.length;M+=3)f(e[M+0],E),f(e[M+1],x),f(e[M+2],b),l(E,x,b,v)}function l(v,E,x,b){let M=b+1,_=[];for(let y=0;y<=M;y++){_[y]=[];let R=v.clone().lerp(x,y/M),A=E.clone().lerp(x,y/M),L=M-y;for(let N=0;N<=L;N++)N===0&&y===M?_[y][N]=R:_[y][N]=R.clone().lerp(A,N/L)}for(let y=0;y<M;y++)for(let R=0;R<2*(M-y)-1;R++){let A=Math.floor(R/2);R%2===0?(d(_[y][A+1]),d(_[y+1][A]),d(_[y][A])):(d(_[y][A+1]),d(_[y+1][A+1]),d(_[y+1][A]))}}function c(v){let E=new U;for(let x=0;x<r.length;x+=3)E.x=r[x+0],E.y=r[x+1],E.z=r[x+2],E.normalize().multiplyScalar(v),r[x+0]=E.x,r[x+1]=E.y,r[x+2]=E.z}function h(){let v=new U;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let x=m(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;o.push(x,1-b)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let E=o[v+0],x=o[v+2],b=o[v+4],M=Math.max(E,x,b),_=Math.min(E,x,b);M>.9&&_<.1&&(E<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,E){let x=v*3;E.x=t[x+0],E.y=t[x+1],E.z=t[x+2]}function g(){let v=new U,E=new U,x=new U,b=new U,M=new pt,_=new pt,y=new pt;for(let R=0,A=0;R<r.length;R+=9,A+=6){v.set(r[R+0],r[R+1],r[R+2]),E.set(r[R+3],r[R+4],r[R+5]),x.set(r[R+6],r[R+7],r[R+8]),M.set(o[A+0],o[A+1]),_.set(o[A+2],o[A+3]),y.set(o[A+4],o[A+5]),b.copy(v).add(E).add(x).divideScalar(3);let L=m(b);S(M,A+0,v,L),S(_,A+2,E,L),S(y,A+4,x,L)}}function S(v,E,x,b){b<0&&v.x===1&&(o[E]=v.x-1),x.x===0&&x.z===0&&(o[E]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var dl=new U,fl=new U,Xh=new U,pl=new Ui,$o=class extends Se{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Br*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:S,b:m,c:p}=pl;if(S.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),pl.getNormal(Xh),u[0]=`${Math.round(S.x*s)},${Math.round(S.y*s)},${Math.round(S.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let E=(v+1)%3,x=u[v],b=u[E],M=pl[h[v]],_=pl[h[E]],y=`${x}_${b}`,R=`${b}_${x}`,A=d.get(R);A?(Xh.dot(A.normal)<=r&&(f.push(M.x,M.y,M.z),f.push(_.x,_.y,_.z)),d.set(R,null)):d.has(y)||d.set(y,{index0:c[v],index1:c[E],normal:Xh.clone()})}}for(let g of d.values())if(g){let{index0:S,index1:m}=g;dl.fromBufferAttribute(a,S),fl.fromBufferAttribute(a,m),f.push(dl.x,dl.y,dl.z),f.push(fl.x,fl.y,fl.z)}this.setAttribute("position",new Jt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new pt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new he;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(fe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(fe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Kr=class extends ri{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bl=class extends Kr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ou(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var xf=new U,yf=new U,qh=new Ou,Yh=new Ou,$h=new Ou,oi=class extends ri{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(yf.subVectors(s[0],s[1]).add(s[0]),c=yf);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(xf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),S=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);S<1e-4&&(S=1),g<1e-4&&(g=S),m<1e-4&&(m=S),qh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,S,m),Yh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,S,m),$h.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,S,m)}else this.curveType==="catmullrom"&&(qh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Yh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),$h.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(qh.calc(l),Yh.calc(l),$h.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function pg(i,t){let e=1-i;return e*e*t}function mg(i,t){return 2*(1-i)*i*t}function gg(i,t){return i*i*t}function Do(i,t,e,n){return pg(i,t)+mg(i,e)+gg(i,n)}function _g(i,t){let e=1-i;return e*e*e*t}function xg(i,t){let e=1-i;return 3*e*e*i*t}function yg(i,t){return 3*(1-i)*i*i*t}function vg(i,t){return i*i*i*t}function No(i,t,e,n,s){return _g(i,t)+xg(i,e)+yg(i,n)+vg(i,s)}var Zo=class extends ri{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(t,s.x,r.x,o.x,a.x),No(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zl=class extends ri{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(No(t,s.x,r.x,o.x,a.x),No(t,s.y,r.y,o.y,a.y),No(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jo=class extends ri{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hl=class extends ri{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends ri{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Do(t,s.x,r.x,o.x),Do(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends ri{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Do(t,s.x,r.x,o.x),Do(t,s.y,r.y,o.y),Do(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(vf(a,l.x,c.x,h.x,u.x),vf(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},kl=Object.freeze({__proto__:null,ArcCurve:Bl,CatmullRomCurve3:oi,CubicBezierCurve:Zo,CubicBezierCurve3:zl,EllipseCurve:Kr,LineCurve:Jo,LineCurve3:Hl,QuadraticBezierCurve:Ko,QuadraticBezierCurve3:jo,SplineCurve:Qo}),Gl=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new kl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ai=class extends Gl{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Jo(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ko(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Zo(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Qo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Kr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},en=class extends ai{constructor(t){super(t),this.uuid=cs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ai().fromJSON(s))}return this}};function Mg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=pp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=wg(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ta(r,o,e,a,l,c,0),o}function pp(i,t,e,n,s){let r;if(s===Og(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Mf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Mf(o/n|0,i[o],i[o+1],r);return r&&jr(r,r.next)&&(na(r),r=r.next),r}function ir(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(jr(e,e.next)||Ve(e.prev,e,e.next)===0)){if(na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ta(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Ig(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?bg(i,n,s,r):Sg(i)){t.push(l.i,i.i,c.i),na(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Eg(ir(i),t),ta(i,t,e,n,s,r,2)):o===2&&Tg(i,t,e,n,s,r):ta(ir(i),t,e,n,s,r,1);break}}}function Sg(i){let t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Io(s,a,r,l,o,c,g.x,g.y)&&Ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function bg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ve(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),S=Math.max(a,l,c),m=Math.max(h,u,d),p=tu(f,g,t,e,n),v=tu(S,m,t,e,n),E=i.prevZ,x=i.nextZ;for(;E&&E.z>=p&&x&&x.z<=v;){if(E.x>=f&&E.x<=S&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Io(a,h,l,u,c,d,E.x,E.y)&&Ve(E.prev,E,E.next)>=0||(E=E.prevZ,x.x>=f&&x.x<=S&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Io(a,h,l,u,c,d,x.x,x.y)&&Ve(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=S&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Io(a,h,l,u,c,d,E.x,E.y)&&Ve(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;x&&x.z<=v;){if(x.x>=f&&x.x<=S&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Io(a,h,l,u,c,d,x.x,x.y)&&Ve(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Eg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!jr(n,s)&&gp(n,e,e.next,s)&&ea(n,s)&&ea(s,n)&&(t.push(n.i,e.i,s.i),na(e),na(e.next),e=i=s),e=e.next}while(e!==i);return ir(e)}function Tg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ng(o,a)){let l=_p(o,a);o=ir(o,o.next),l=ir(l,l.next),ta(o,t,e,n,s,r,0),ta(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function wg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=pp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Dg(c))}s.sort(Ag);for(let r=0;r<s.length;r++)e=Rg(s[r],e);return e}function Ag(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Rg(i,t){let e=Cg(i,t);if(!e)return t;let n=_p(e,i);return ir(n,n.next),ir(e,e.next)}function Cg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(jr(i,e))return e;do{if(jr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&mp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ea(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Pg(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Pg(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function Ig(i,t,e,n){let s=i;do s.z===0&&(s.z=tu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Lg(s)}function Lg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function tu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Dg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function mp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Io(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&mp(i,t,e,n,s,r,o,a)}function Ng(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ug(i,t)&&(ea(i,t)&&ea(t,i)&&Fg(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||jr(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function jr(i,t){return i.x===t.x&&i.y===t.y}function gp(i,t,e,n){let s=gl(Ve(i,t,e)),r=gl(Ve(i,t,n)),o=gl(Ve(e,n,i)),a=gl(Ve(e,n,t));return!!(s!==r&&o!==a||s===0&&ml(i,e,t)||r===0&&ml(i,n,t)||o===0&&ml(e,i,n)||a===0&&ml(e,t,n))}function ml(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function gl(i){return i>0?1:i<0?-1:0}function Ug(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&gp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ea(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function Fg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _p(i,t){let e=eu(i.i,i.x,i.y),n=eu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Mf(i,t,e,n){let s=eu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function eu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Og(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var nu=class{static triangulate(t,e,n=2){return Mg(t,e,n)}},Zs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Sf(t),bf(n,t);let o=t.length;e.forEach(Sf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,bf(n,e[l]);let a=nu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Sf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Nn=class i extends Se{constructor(t=new en([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Bg,E,x=!1,b,M,_,y;if(p){E=p.getSpacedPoints(h),x=!0,d=!1;let et=p.isCatmullRomCurve3?p.closed:!1;b=p.computeFrenetFrames(h,et),M=new U,_=new U,y=new U}d||(m=0,f=0,g=0,S=0);let R=a.extractPoints(c),A=R.shape,L=R.holes;if(!Zs.isClockWise(A)){A=A.reverse();for(let et=0,mt=L.length;et<mt;et++){let Mt=L[et];Zs.isClockWise(Mt)&&(L[et]=Mt.reverse())}}function O(et){let Mt=10000000000000001e-36,It=et[0];for(let xt=1;xt<=et.length;xt++){let te=xt%et.length,it=et[te],Tt=it.x-It.x,At=it.y-It.y,Ct=Tt*Tt+At*At,B=Math.max(Math.abs(it.x),Math.abs(it.y),Math.abs(It.x),Math.abs(It.y)),Xt=Mt*B*B;if(Ct<=Xt){et.splice(te,1),xt--;continue}It=it}}O(A),L.forEach(O);let D=L.length,k=A;for(let et=0;et<D;et++){let mt=L[et];A=A.concat(mt)}function z(et,mt,Mt){return mt||re("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(mt,Mt)}let H=A.length;function tt(et,mt,Mt){let It,xt,te,it=et.x-mt.x,Tt=et.y-mt.y,At=Mt.x-et.x,Ct=Mt.y-et.y,B=it*it+Tt*Tt,Xt=it*Ct-Tt*At;if(Math.abs(Xt)>Number.EPSILON){let ht=Math.sqrt(B),Kt=Math.sqrt(At*At+Ct*Ct),Rt=mt.x-Tt/ht,lt=mt.y+it/ht,ct=Mt.x-Ct/Kt,wt=Mt.y+At/Kt,I=((ct-Rt)*Ct-(wt-lt)*At)/(it*Ct-Tt*At);It=Rt+it*I-et.x,xt=lt+Tt*I-et.y;let w=It*It+xt*xt;if(w<=2)return new pt(It,xt);te=Math.sqrt(w/2)}else{let ht=!1;it>Number.EPSILON?At>Number.EPSILON&&(ht=!0):it<-Number.EPSILON?At<-Number.EPSILON&&(ht=!0):Math.sign(Tt)===Math.sign(Ct)&&(ht=!0),ht?(It=-Tt,xt=it,te=Math.sqrt(B)):(It=it,xt=Tt,te=Math.sqrt(B/2))}return new pt(It/te,xt/te)}let Y=[];for(let et=0,mt=k.length,Mt=mt-1,It=et+1;et<mt;et++,Mt++,It++)Mt===mt&&(Mt=0),It===mt&&(It=0),Y[et]=tt(k[et],k[Mt],k[It]);let F=[],G,Z=Y.concat();for(let et=0,mt=D;et<mt;et++){let Mt=L[et];G=[];for(let It=0,xt=Mt.length,te=xt-1,it=It+1;It<xt;It++,te++,it++)te===xt&&(te=0),it===xt&&(it=0),G[It]=tt(Mt[It],Mt[te],Mt[it]);F.push(G),Z=Z.concat(G)}let gt;if(m===0)gt=Zs.triangulateShape(k,L);else{let et=[],mt=[];for(let Mt=0;Mt<m;Mt++){let It=Mt/m,xt=f*Math.cos(It*Math.PI/2),te=g*Math.sin(It*Math.PI/2)+S;for(let it=0,Tt=k.length;it<Tt;it++){let At=z(k[it],Y[it],te);Pt(At.x,At.y,-xt),It===0&&et.push(At)}for(let it=0,Tt=D;it<Tt;it++){let At=L[it];G=F[it];let Ct=[];for(let B=0,Xt=At.length;B<Xt;B++){let ht=z(At[B],G[B],te);Pt(ht.x,ht.y,-xt),It===0&&Ct.push(ht)}It===0&&mt.push(Ct)}}gt=Zs.triangulateShape(et,mt)}let V=gt.length,Et=g+S;for(let et=0;et<H;et++){let mt=d?z(A[et],Z[et],Et):A[et];x?(_.copy(b.normals[0]).multiplyScalar(mt.x),M.copy(b.binormals[0]).multiplyScalar(mt.y),y.copy(E[0]).add(_).add(M),Pt(y.x,y.y,y.z)):Pt(mt.x,mt.y,0)}for(let et=1;et<=h;et++)for(let mt=0;mt<H;mt++){let Mt=d?z(A[mt],Z[mt],Et):A[mt];x?(_.copy(b.normals[et]).multiplyScalar(Mt.x),M.copy(b.binormals[et]).multiplyScalar(Mt.y),y.copy(E[et]).add(_).add(M),Pt(y.x,y.y,y.z)):Pt(Mt.x,Mt.y,u/h*et)}for(let et=m-1;et>=0;et--){let mt=et/m,Mt=f*Math.cos(mt*Math.PI/2),It=g*Math.sin(mt*Math.PI/2)+S;for(let xt=0,te=k.length;xt<te;xt++){let it=z(k[xt],Y[xt],It);Pt(it.x,it.y,u+Mt)}for(let xt=0,te=L.length;xt<te;xt++){let it=L[xt];G=F[xt];for(let Tt=0,At=it.length;Tt<At;Tt++){let Ct=z(it[Tt],G[Tt],It);x?Pt(Ct.x,Ct.y+E[h-1].y,E[h-1].x+Mt):Pt(Ct.x,Ct.y,u+Mt)}}}K(),_t();function K(){let et=s.length/3;if(d){let mt=0,Mt=H*mt;for(let It=0;It<V;It++){let xt=gt[It];Ut(xt[2]+Mt,xt[1]+Mt,xt[0]+Mt)}mt=h+m*2,Mt=H*mt;for(let It=0;It<V;It++){let xt=gt[It];Ut(xt[0]+Mt,xt[1]+Mt,xt[2]+Mt)}}else{for(let mt=0;mt<V;mt++){let Mt=gt[mt];Ut(Mt[2],Mt[1],Mt[0])}for(let mt=0;mt<V;mt++){let Mt=gt[mt];Ut(Mt[0]+H*h,Mt[1]+H*h,Mt[2]+H*h)}}n.addGroup(et,s.length/3-et,0)}function _t(){let et=s.length/3,mt=0;ot(k,mt),mt+=k.length;for(let Mt=0,It=L.length;Mt<It;Mt++){let xt=L[Mt];ot(xt,mt),mt+=xt.length}n.addGroup(et,s.length/3-et,1)}function ot(et,mt){let Mt=et.length;for(;--Mt>=0;){let It=Mt,xt=Mt-1;xt<0&&(xt=et.length-1);for(let te=0,it=h+m*2;te<it;te++){let Tt=H*te,At=H*(te+1),Ct=mt+It+Tt,B=mt+xt+Tt,Xt=mt+xt+At,ht=mt+It+At;Nt(Ct,B,Xt,ht)}}}function Pt(et,mt,Mt){l.push(et),l.push(mt),l.push(Mt)}function Ut(et,mt,Mt){Ht(et),Ht(mt),Ht(Mt);let It=s.length/3,xt=v.generateTopUV(n,s,It-3,It-2,It-1);Wt(xt[0]),Wt(xt[1]),Wt(xt[2])}function Nt(et,mt,Mt,It){Ht(et),Ht(mt),Ht(It),Ht(mt),Ht(Mt),Ht(It);let xt=s.length/3,te=v.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);Wt(te[0]),Wt(te[1]),Wt(te[3]),Wt(te[1]),Wt(te[2]),Wt(te[3])}function Ht(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function Wt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new kl[s.type]().fromJSON(s)),new i(n,t.options)}},Bg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,o),new pt(a,l),new pt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],S=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new pt(o,1-l),new pt(c,1-u),new pt(d,1-g),new pt(S,1-p)]:[new pt(a,1-l),new pt(h,1-u),new pt(f,1-g),new pt(m,1-p)]}};function zg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ia=class i extends Ol{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Xn=class i extends Se{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new U,d=new pt,f=new U,g=new U,S=new U,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,S.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=S.x,f.y+=S.y,f.z+=S.z,f.normalize(),l.push(f.x,f.y,f.z),S.copy(g)}for(let v=0;v<=e;v++){let E=n+v*h*s,x=Math.sin(E),b=Math.cos(E);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*x,u.y=t[M].y,u.z=t[M].x*b,o.push(u.x,u.y,u.z),d.x=v/e,d.y=M/(t.length-1),a.push(d.x,d.y);let _=l[3*M+0]*x,y=l[3*M+1],R=l[3*M+0]*b;c.push(_,y,R)}}for(let v=0;v<e;v++)for(let E=0;E<t.length-1;E++){let x=E+v*t.length,b=x,M=x+t.length,_=x+t.length+1,y=x+1;r.push(b,M,y),r.push(_,y,M)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Te=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],S=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let E=0;E<c;E++){let x=E*u-r;g.push(x,-v,0),S.push(0,0,1),m.push(E/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let E=v+c*p,x=v+c*(p+1),b=v+1+c*(p+1),M=v+1+c*p;f.push(E,x,M),f.push(x,b,M)}this.setIndex(f),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(S,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var nn=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,d=new U,f=[],g=[],S=[],m=[];for(let p=0;p<=n;p++){let v=[],E=p/n,x=o+E*a,b=t*Math.cos(x),M=Math.sqrt(t*t-b*b),_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let y=0;y<=e;y++){let R=y/e,A=s+R*r;u.x=-M*Math.cos(A),u.y=b,u.z=M*Math.sin(A),g.push(u.x,u.y,u.z),d.copy(u).normalize(),S.push(d.x,d.y,d.z),m.push(R+_,1-E),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let E=h[p][v+1],x=h[p][v],b=h[p+1][v],M=h[p+1][v+1];(p!==0||o>0)&&f.push(E,x,M),(p!==n-1||l<Math.PI)&&f.push(x,b,M)}this.setIndex(f),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(S,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var vi=class i extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new U,f=new U,g=new U;for(let S=0;S<=n;S++){let m=o+S/n*a;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(S/n)}}for(let S=1;S<=n;S++)for(let m=1;m<=s;m++){let p=(s+1)*S+m-1,v=(s+1)*(S-1)+m-1,E=(s+1)*(S-1)+m,x=(s+1)*S+m;l.push(p,v,x),l.push(v,E,x)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Oi=class i extends Se{constructor(t=new jo(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new pt,h=new U,u=[],d=[],f=[],g=[];S(),this.setIndex(g),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(f,2));function S(){for(let E=0;E<e;E++)m(E);m(r===!1?e:0),v(),p()}function m(E){h=t.getPointAt(E/e,h);let x=o.normals[E],b=o.binormals[E];for(let M=0;M<=s;M++){let _=M/s*Math.PI*2,y=Math.sin(_),R=-Math.cos(_);l.x=R*x.x+y*b.x,l.y=R*x.y+y*b.y,l.z=R*x.z+y*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let E=1;E<=e;E++)for(let x=1;x<=s;x++){let b=(s+1)*(E-1)+(x-1),M=(s+1)*E+(x-1),_=(s+1)*E+x,y=(s+1)*(E-1)+x;g.push(b,M,y),g.push(M,_,y)}}function v(){for(let E=0;E<=e;E++)for(let x=0;x<=s;x++)c.x=E/e,c.y=x/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new kl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var sa=class extends yi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new jt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function cr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ef(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ef(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Fn(i){let t={};for(let e=0;e<i.length;e++){let n=cr(i[e]);for(let s in n)t[s]=n[s]}return t}function Ef(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var $c={clone:cr,merge:Fn},kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=Hg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vl=class extends Un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ge=class extends yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ss=class extends ge{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Js('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Js('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ra=class extends yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=oc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wl=class extends yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xl=class extends yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};var oa=class extends er{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Nr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _l(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Cs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ql=class extends Cs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case jh:r=t,a=2*e-n;break;case Qh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jh:o=t,l=2*n-e;break;case Qh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),S=g*g,m=S*g,p=-d*m+2*d*S-d*g,v=(1+d)*m+(-1.5-2*d)*S+(-.5+d)*g+1,E=(-1-f)*m+(1.5+f)*S+.5*g,x=f*m-f*S;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+v*o[c+b]+E*o[l+b]+x*o[u+b];return r}},Yl=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},$l=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zl=class extends Cs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),S=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*S+o[l+m]*g;return r}let d=a*2,f=t-1;for(let g=0;g!==a;++g){let S=o[c+g],m=o[l+g],p=f*d+g*2,v=u[p],E=u[p+1],x=t*d+g*2,b=h[x],M=h[x+1],_=Wg(n,e,v,b,s);r[g]=xp(_,S,E,M,m)}return r}};function xp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Vg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=xp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Vg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var li=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nr(e,this.TimeBufferType),this.values=Nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Nr(t.times,Array),values:Nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_l(t.settings)&&(n.settings={inTangents:Nr(t.settings.inTangents,Array),outTangents:Nr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Uo:e=this.InterpolantFactoryMethodDiscrete;break;case Cl:e=this.InterpolantFactoryMethodLinear;break;case vl:e=this.InterpolantFactoryMethodSmooth;break;case Jh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return Cl;case this.InterpolantFactoryMethodSmooth:return vl;case this.InterpolantFactoryMethodBezier:return Jh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_l(this.settings)&&(Tf(this.settings.inTangents,t),Tf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_l(this.settings)&&(wf(this.settings.inTangents,t),wf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){re("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&P0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let S=e[u+g];if(S!==e[d+g]||S!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_l(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Tf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function wf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Cl;var Ps=class extends li{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Uo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};Jl.prototype.ValueTypeName="color";var Kl=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};Kl.prototype.ValueTypeName="number";var jl=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Wn.slerpFlat(r,0,o,c-a,o,c,l);return r}},aa=class extends li{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new jl(this.times,this.values,this.getValueSize(),t)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends li{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Uo;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};Ql.prototype.ValueTypeName="vector";var Hr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Af(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Af(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Af(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var tc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yp=new tc,Ls=class{constructor(t){this.manager=t!==void 0?t:yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ki={},iu=class extends Error{constructor(t,e){super(t),this.response=e}},ec=class extends Ls{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Hr.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Ki[t]!==void 0){Ki[t].push({onLoad:e,onProgress:n,onError:s});return}Ki[t]=[],Ki[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&se("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ki[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,S=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:E,value:x})=>{if(E)p.close();else{S+=x.byteLength;let b=new ProgressEvent("progress",{lengthComputable:g,loaded:S,total:f});for(let M=0,_=h.length;M<_;M++){let y=h[M];y.onProgress&&y.onProgress(b)}p.enqueue(x),v()}},E=>{p.error(E)})}}});return new Response(m)}else throw new iu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Hr.add(`file:${t}`,c);let h=Ki[t];delete Ki[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ki[t];if(h===void 0)throw this.manager.itemError(t),c;delete Ki[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ur=new WeakMap,nc=class extends Ls{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Hr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Ur.get(o);u===void 0&&(u=[],Ur.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Wr("img");function l(){h(),e&&e(this);let u=Ur.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Ur.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Hr.remove(`image:${t}`);let d=Ur.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}Ur.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Hr.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var la=class extends Ls{constructor(t){super(t)}load(t,e,n,s){let r=this,o=new is,a=new ec(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):re(h);return}r._applyTexData(o,c),e&&e(o,c)},n,s),o}createDataTexture(t){let e=new is;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:mi,t.wrapT=e.wrapT!==void 0?e.wrapT:mi,t.magFilter=e.magFilter!==void 0?e.magFilter:We,t.minFilter=e.minFilter!==void 0?e.minFilter:We,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Jn),e.mipmapCount===1&&(t.minFilter=We),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},ca=class extends Ls{constructor(t){super(t)}load(t,e,n,s){let r=new Ln,o=new nc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ds=class extends $e{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ha=class extends Ds{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Zh=new he,Rf=new U,Cf=new U,Qr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Rf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rf),Cf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Zh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Zh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Vr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Zh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xl=new U,yl=new Wn,Ni=new U,ua=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xl,yl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,yl,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(xl,yl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,yl,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ws=new U,Pf=new pt,If=new pt,Qe=class extends ua{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Br*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ws.x,ws.y).multiplyScalar(-t/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-t/ws.z)}getViewSize(t,e){return this.getViewBounds(t,Pf,If),e.subVectors(If,Pf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Br*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},su=class extends Qr{constructor(){super(new Qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=js*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},sr=class extends Ds{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new su}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},ru=class extends Qr{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0}},rs=class extends Ds{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ru}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},rr=class extends ua{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ou=class extends Qr{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},to=class extends Ds{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new ou}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},da=class extends Ds{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Fr=-90,Or=1,eo=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(Fr,Or,t,e);s.layers=this.layers,this.add(s);let r=new Qe(Fr,Or,t,e);r.layers=this.layers,this.add(r);let o=new Qe(Fr,Or,t,e);o.layers=this.layers,this.add(o);let a=new Qe(Fr,Or,t,e);a.layers=this.layers,this.add(a);let l=new Qe(Fr,Or,t,e);l.layers=this.layers,this.add(l);let c=new Qe(Fr,Or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ic=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zu="\\[\\]\\.:\\/",Xg=new RegExp("["+zu+"]","g"),Hu="[^"+zu+"]",qg="[^"+zu.replace("\\.","")+"]",Yg=/((?:WC+[\/:])*)/.source.replace("WC",Hu),$g=/(WCOD+)?/.source.replace("WCOD",qg),Zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hu),Jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hu),Kg=new RegExp("^"+Yg+$g+Zg+Jg+"$"),jg=["material","materials","bones","map"],au=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(t){let e=Kg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=au;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zM=new Float32Array(1);var no=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=fe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(fe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var qu=class qu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};qu.prototype.isMatrix2=!0;var lu=qu;var fa=class extends Ai{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function ku(i,t,e,n){let s=Qg(n);switch(e){case Eu:return i*t;case dc:return i*t/s.components*s.byteLength;case fc:return i*t/s.components*s.byteLength;case Fs:return i*t*2/s.components*s.byteLength;case pc:return i*t*2/s.components*s.byteLength;case Tu:return i*t*3/s.components*s.byteLength;case ci:return i*t*4/s.components*s.byteLength;case mc:return i*t*4/s.components*s.byteLength;case _a:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:case yc:return Math.max(i,16)*Math.max(t,8)/4;case gc:case xc:return Math.max(i,8)*Math.max(t,8)/2;case vc:case Mc:case bc:case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sc:case Ma:case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Hc:case kc:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vc:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sa:case Xc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qg(i){switch(i){case Kn:case vu:return{byteLength:1,components:1};case lo:case Mu:case ze:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case Pi:case cc:case qn:return{byteLength:4,components:1};case Su:case bu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function kp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function s_(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],S=u[f];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++d,u[d]=S)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let S=u[f];i.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var r_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o_=`#ifdef USE_ALPHAHASH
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
#endif`,a_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u_=`#ifdef USE_AOMAP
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
#endif`,d_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f_=`#ifdef USE_BATCHING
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
#endif`,p_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,__=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x_=`#ifdef USE_IRIDESCENCE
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
#endif`,y_=`#ifdef USE_BUMPMAP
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
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,T_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,A_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,R_=`#define PI 3.141592653589793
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
} // validated`,C_=`vec3 transformedNormal = objectNormal;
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
#endif`,P_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,D_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N_="gl_FragColor = linearToOutputTexel( gl_FragColor );",U_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F_=`#ifdef USE_ENVMAP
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
#endif`,O_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,B_=`#ifdef USE_ENVMAP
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
#endif`,z_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H_=`#ifdef USE_ENVMAP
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
#endif`,k_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,W_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X_=`#ifdef USE_GRADIENTMAP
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
}`,q_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,J_=`#ifdef USE_ENVMAP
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
#endif`,K_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ex=`PhysicalMaterial material;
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
#endif`,nx=`uniform sampler2D dfgLUT;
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
}`,ix=`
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
#endif`,sx=`#if defined( RE_IndirectDiffuse )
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
#endif`,rx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ox=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,px=`#if defined( USE_POINTS_UV )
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
#endif`,mx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_x=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xx=`#if defined( USE_MORPHCOLORS )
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
#endif`,yx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`#ifdef USE_MORPHTARGETS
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
#endif`,Mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ax=`#ifdef USE_NORMALMAP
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
#endif`,Rx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ux=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vx=`float getShadowMask() {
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
}`,Wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xx=`#ifdef USE_SKINNING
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
#endif`,qx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yx=`#ifdef USE_SKINNING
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
#endif`,$x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jx=`#ifdef USE_TRANSMISSION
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
#endif`,Qx=`#ifdef USE_TRANSMISSION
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ry=`uniform sampler2D t2D;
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ay=`uniform float backgroundBlurriness;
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`#include <common>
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
}`,uy=`#if DEPTH_PACKING == 3200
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
}`,dy=`#define DISTANCE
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
}`,fy=`#define DISTANCE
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
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,my=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`uniform float scale;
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
}`,_y=`uniform vec3 diffuse;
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
}`,xy=`#include <common>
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
}`,yy=`uniform vec3 diffuse;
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
}`,vy=`#define LAMBERT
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
}`,My=`#define LAMBERT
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
}`,Sy=`#define MATCAP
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
}`,by=`#define MATCAP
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
}`,Ey=`#define NORMAL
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
}`,Ty=`#define NORMAL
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
}`,wy=`#define PHONG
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
}`,Ay=`#define PHONG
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
}`,Ry=`#define STANDARD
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
}`,Cy=`#define STANDARD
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
}`,Py=`#define TOON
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
}`,Iy=`#define TOON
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
}`,Ly=`uniform float size;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Ny=`#include <common>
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
}`,Uy=`uniform vec3 color;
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
}`,Fy=`uniform float rotation;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:r_,alphahash_pars_fragment:o_,alphamap_fragment:a_,alphamap_pars_fragment:l_,alphatest_fragment:c_,alphatest_pars_fragment:h_,aomap_fragment:u_,aomap_pars_fragment:d_,batching_pars_vertex:f_,batching_vertex:p_,begin_vertex:m_,beginnormal_vertex:g_,bsdfs:__,iridescence_fragment:x_,bumpmap_pars_fragment:y_,clipping_planes_fragment:v_,clipping_planes_pars_fragment:M_,clipping_planes_pars_vertex:S_,clipping_planes_vertex:b_,color_fragment:E_,color_pars_fragment:T_,color_pars_vertex:w_,color_vertex:A_,common:R_,defaultnormal_vertex:C_,displacementmap_pars_vertex:P_,displacementmap_vertex:I_,emissivemap_fragment:L_,emissivemap_pars_fragment:D_,colorspace_fragment:N_,colorspace_pars_fragment:U_,envmap_fragment:F_,envmap_common_pars_fragment:O_,envmap_pars_fragment:B_,envmap_pars_vertex:z_,envmap_physical_pars_fragment:J_,envmap_vertex:H_,fog_vertex:k_,fog_pars_vertex:G_,fog_fragment:V_,fog_pars_fragment:W_,gradientmap_pars_fragment:X_,lightmap_pars_fragment:q_,lights_lambert_fragment:Y_,lights_lambert_pars_fragment:$_,lights_pars_begin:Z_,lights_toon_fragment:K_,lights_toon_pars_fragment:j_,lights_phong_fragment:Q_,lights_phong_pars_fragment:tx,lights_physical_fragment:ex,lights_physical_pars_fragment:nx,lights_fragment_begin:ix,lights_fragment_maps:sx,lights_fragment_end:rx,lightprobes_pars_fragment:ox,logdepthbuf_fragment:ax,logdepthbuf_pars_fragment:lx,logdepthbuf_pars_vertex:cx,logdepthbuf_vertex:hx,map_fragment:ux,map_pars_fragment:dx,map_particle_fragment:fx,map_particle_pars_fragment:px,metalnessmap_fragment:mx,metalnessmap_pars_fragment:gx,morphinstance_vertex:_x,morphcolor_vertex:xx,morphnormal_vertex:yx,morphtarget_pars_vertex:vx,morphtarget_vertex:Mx,normal_fragment_begin:Sx,normal_fragment_maps:bx,normal_pars_fragment:Ex,normal_pars_vertex:Tx,normal_vertex:wx,normalmap_pars_fragment:Ax,clearcoat_normal_fragment_begin:Rx,clearcoat_normal_fragment_maps:Cx,clearcoat_pars_fragment:Px,iridescence_pars_fragment:Ix,opaque_fragment:Lx,packing:Dx,premultiplied_alpha_fragment:Nx,project_vertex:Ux,dithering_fragment:Fx,dithering_pars_fragment:Ox,roughnessmap_fragment:Bx,roughnessmap_pars_fragment:zx,shadowmap_pars_fragment:Hx,shadowmap_pars_vertex:kx,shadowmap_vertex:Gx,shadowmask_pars_fragment:Vx,skinbase_vertex:Wx,skinning_pars_vertex:Xx,skinning_vertex:qx,skinnormal_vertex:Yx,specularmap_fragment:$x,specularmap_pars_fragment:Zx,tonemapping_fragment:Jx,tonemapping_pars_fragment:Kx,transmission_fragment:jx,transmission_pars_fragment:Qx,uv_pars_fragment:ty,uv_pars_vertex:ey,uv_vertex:ny,worldpos_vertex:iy,background_vert:sy,background_frag:ry,backgroundCube_vert:oy,backgroundCube_frag:ay,cube_vert:ly,cube_frag:cy,depth_vert:hy,depth_frag:uy,distance_vert:dy,distance_frag:fy,equirect_vert:py,equirect_frag:my,linedashed_vert:gy,linedashed_frag:_y,meshbasic_vert:xy,meshbasic_frag:yy,meshlambert_vert:vy,meshlambert_frag:My,meshmatcap_vert:Sy,meshmatcap_frag:by,meshnormal_vert:Ey,meshnormal_frag:Ty,meshphong_vert:wy,meshphong_frag:Ay,meshphysical_vert:Ry,meshphysical_frag:Cy,meshtoon_vert:Py,meshtoon_frag:Iy,points_vert:Ly,points_frag:Dy,shadow_vert:Ny,shadow_frag:Uy,sprite_vert:Fy,sprite_frag:Oy},Gt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Hi={basic:{uniforms:Fn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Fn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Fn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Fn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Fn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new jt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Fn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Fn([Gt.points,Gt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Fn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Fn([Gt.common,Gt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Fn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Fn([Gt.sprite,Gt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:Fn([Gt.common,Gt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:Fn([Gt.lights,Gt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Hi.physical={uniforms:Fn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Zc={r:0,b:0,g:0},By=new he,Gp=new ae;Gp.set(-1,0,0,0,1,0,0,0,1);function zy(i,t,e,n,s,r){let o=new jt(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){let x=v.backgroundBlurriness>0;E=t.get(E,x)}return E}function g(v){let E=!1,x=f(v);x===null?m(o,a):x&&x.isColor&&(m(x,1),E=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(v,E){let x=f(E);x&&x.isCubeTexture?(c===void 0&&(c=new qt(new on(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:cr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,M,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(By.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gp),c.material.toneMapped=Me.getTransfer(x.colorSpace)!==Re,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new qt(new Te(2,2),new Un({name:"BackgroundMaterial",uniforms:cr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Me.getTransfer(x.colorSpace)!==Re,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,E){v.getRGB(Zc,Bu(i)),e.buffers.color.setClear(Zc.r,Zc.g,Zc.b,E,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,E=1){o.set(v),a=E,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:g,addToRenderList:S,dispose:p}}function Hy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(L,N,O,D,k){let z=!1,H=u(L,D,O,N);r!==H&&(r=H,c(r.object)),z=f(L,D,O,k),z&&g(L,D,O,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,x(L,N,O,D),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,N,O,D){let k=D.wireframe===!0,z=n[N.id];z===void 0&&(z={},n[N.id]=z);let H=L.isInstancedMesh===!0?L.id:0,tt=z[H];tt===void 0&&(tt={},z[H]=tt);let Y=tt[O.id];Y===void 0&&(Y={},tt[O.id]=Y);let F=Y[k];return F===void 0&&(F=d(l()),Y[k]=F),F}function d(L){let N=[],O=[],D=[];for(let k=0;k<e;k++)N[k]=0,O[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:D,object:L,attributes:{},index:null}}function f(L,N,O,D){let k=r.attributes,z=N.attributes,H=0,tt=O.getAttributes();for(let Y in tt)if(tt[Y].location>=0){let G=k[Y],Z=z[Y];if(Z===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),G===void 0||G.attribute!==Z||Z&&G.data!==Z.data)return!0;H++}return r.attributesNum!==H||r.index!==D}function g(L,N,O,D){let k={},z=N.attributes,H=0,tt=O.getAttributes();for(let Y in tt)if(tt[Y].location>=0){let G=z[Y];G===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(G=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(G=L.instanceColor));let Z={};Z.attribute=G,G&&G.data&&(Z.data=G.data),k[Y]=Z,H++}r.attributes=k,r.attributesNum=H,r.index=D}function S(){let L=r.newAttributes;for(let N=0,O=L.length;N<O;N++)L[N]=0}function m(L){p(L,0)}function p(L,N){let O=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;O[L]=1,D[L]===0&&(i.enableVertexAttribArray(L),D[L]=1),k[L]!==N&&(i.vertexAttribDivisor(L,N),k[L]=N)}function v(){let L=r.newAttributes,N=r.enabledAttributes;for(let O=0,D=N.length;O<D;O++)N[O]!==L[O]&&(i.disableVertexAttribArray(O),N[O]=0)}function E(L,N,O,D,k,z,H){H===!0?i.vertexAttribIPointer(L,N,O,k,z):i.vertexAttribPointer(L,N,O,D,k,z)}function x(L,N,O,D){S();let k=D.attributes,z=O.getAttributes(),H=N.defaultAttributeValues;for(let tt in z){let Y=z[tt];if(Y.location>=0){let F=k[tt];if(F===void 0&&(tt==="instanceMatrix"&&L.instanceMatrix&&(F=L.instanceMatrix),tt==="instanceColor"&&L.instanceColor&&(F=L.instanceColor)),F!==void 0){let G=F.normalized,Z=F.itemSize,gt=t.get(F);if(gt===void 0)continue;let V=gt.buffer,Et=gt.type,K=gt.bytesPerElement,_t=Et===i.INT||Et===i.UNSIGNED_INT||F.gpuType===cc;if(F.isInterleavedBufferAttribute){let ot=F.data,Pt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,Ut=F.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Nt=0;Nt<Y.locationSize;Nt++)p(Y.location+Nt,ot.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Nt=0;Nt<Y.locationSize;Nt++)m(Y.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,V);for(let Nt=0;Nt<Y.locationSize;Nt++)E(Y.location+Nt,Z/Y.locationSize,Et,G,Pt*K,(Ut+Z/Y.locationSize*Nt)*K,_t)}else{if(F.isInstancedBufferAttribute){for(let ot=0;ot<Y.locationSize;ot++)p(Y.location+ot,F.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ot=0;ot<Y.locationSize;ot++)m(Y.location+ot);i.bindBuffer(i.ARRAY_BUFFER,V);for(let ot=0;ot<Y.locationSize;ot++)E(Y.location+ot,Z/Y.locationSize,Et,G,Z*K,Z/Y.locationSize*ot*K,_t)}}else if(H!==void 0){let G=H[tt];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(Y.location,G);break;case 3:i.vertexAttrib3fv(Y.location,G);break;case 4:i.vertexAttrib4fv(Y.location,G);break;default:i.vertexAttrib1fv(Y.location,G)}}}}v()}function b(){R();for(let L in n){let N=n[L];for(let O in N){let D=N[O];for(let k in D){let z=D[k];for(let H in z)h(z[H].object),delete z[H];delete D[k]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let N=n[L.id];for(let O in N){let D=N[O];for(let k in D){let z=D[k];for(let H in z)h(z[H].object),delete z[H];delete D[k]}}delete n[L.id]}function _(L){for(let N in n){let O=n[N];for(let D in O){let k=O[D];if(k[L.id]===void 0)continue;let z=k[L.id];for(let H in z)h(z[H].object),delete z[H];delete k[L.id]}}}function y(L){for(let N in n){let O=n[N],D=L.isInstancedMesh===!0?L.id:0,k=O[D];if(k!==void 0){for(let z in k){let H=k[z];for(let tt in H)h(H[tt].object),delete H[tt];delete k[z]}delete O[D],Object.keys(O).length===0&&delete n[N]}}}function R(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:m,disableUnusedAttributes:v}}function ky(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Gy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==ci&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let y=_===ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Kn&&_!==qn&&!y&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:x,maxSamples:b,samples:M}}function Vy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Sn,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,S=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,E=v*4,x=p.clippingState||null;l.value=x,x=h(g,d,E,f);for(let b=0;b!==E;++b)x[b]=e[b];p.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let S=u!==null?u.length:0,m=null;if(S!==0){if(m=l.value,g!==!0||m===null){let p=f+S*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,x=f;E!==S;++E,x+=4)o.copy(u[E]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}var wa=class extends Ye{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new on(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:as});r.uniforms.tEquirect.value=e;let o=new qt(s,r),a=e.minFilter;return e.minFilter===Jn&&(e.minFilter=We),new eo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},vp=256,Wy=3,Xy=20,Vp=256,Wp=16,qy=3,Yy=new U,$y=new jt,ho=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new eo(1,10,null),this._boxMesh=new qt(new on(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Yy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor($y));let m=new eo(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vp,Nu(t))}_fromTexture(t,e){t.mapping===lr||t.mapping===oo?this._setSize(t.image.length===0?vp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Mp(t,!1,!1),n=Math.log2(t)-Wy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===lr||t.mapping===oo?(this._cubemapMaterial===null&&(this._cubemapMaterial=bp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zy(),this._integrationMaterial=Jy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-qy)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Vp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ky());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Mp(i,t,e){return new wa(i,{minFilter:Jn,generateMipmaps:t,type:ze,colorSpace:Ks,depthBuffer:e})}function Aa(i,t,e){return new Un({name:i,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:bn,blending:as,depthTest:!1,depthWrite:!1})}function Zy(){return Aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vp}u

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
	`)}function Jy(){return Aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wp}},`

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
	`)}function Ky(){return Aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xy}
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
	`)}function Sp(){return Aa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bp(){return Aa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ao||f===ac)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let S=new wa(g.height);return S.fromEquirectangularTexture(i,d),t.set(d,S),d.addEventListener("dispose",c),a(S.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===ao||f===ac,S=f===lr||f===oo;if(g||S){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new ho(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return g&&v&&v.height>0||S&&v&&l(v)?(n===null&&(n=new ho(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===ao?d.mapping=lr:f===ac&&(d.mapping=oo),d}function l(d){let f=0,g=6;for(let S=0;S<g;S++)d[S]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Qy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Js("WebGLRenderer: "+n+" extension not supported."),s}}}function tv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let S=r.get(g);S&&(t.remove(S),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function h(g){let S=g.attributes;for(let m in S)t.update(S[m],i.ARRAY_BUFFER)}function u(g){let S=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=S!==null?S.array.length:m.array.length/3-1,E=m.count>=65535?ko:Ho,x=new E(Math.ceil(v/3)*6,1),b=x.array;if(S!==null){let _=S.array;p=S.version;for(let y=0,R=0;y<v;y+=3){let A=_[y+0],L=_[y+1],N=_[y+2];b[R++]=A,b[R++]=L,b[R++]=L,b[R++]=N,b[R++]=N,b[R++]=A}}else{p=m.version;for(let _=0,y=0;_<v;_+=3){let R=_+0,A=_+1,L=_+2;b[y++]=R,b[y++]=A,b[y++]=A,b[y++]=L,b[y++]=L,b[y++]=R}}x.version=p;let M=r.get(g);M&&t.remove(M),r.set(g,x)}function d(g){let S=r.get(g);if(S){let m=g.index;m!==null&&S.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let S=s[g].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function ev(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let S=0;for(let m=0;m<f;m++)S+=d[m];e.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function nv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:re("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function iv(i,t,e){let n=new WeakMap,s=new Ce;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let R=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),S===!0&&(E=3);let x=a.attributes.position.count*E,b=1;x>t.maxTextureSize&&(b=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let M=new Float32Array(x*b*4*u),_=new Bo(M,x,b,u);_.type=qn,_.needsUpdate=!0;let y=E*4;for(let A=0;A<u;A++){let L=m[A],N=p[A],O=v[A],D=x*b*4*A;for(let k=0;k<L.count;k++){let z=k*y;f===!0&&(s.fromBufferAttribute(L,k),M[D+z+0]=s.x,M[D+z+1]=s.y,M[D+z+2]=s.z,M[D+z+3]=0),g===!0&&(s.fromBufferAttribute(N,k),M[D+z+4]=s.x,M[D+z+5]=s.y,M[D+z+6]=s.z,M[D+z+7]=0),S===!0&&(s.fromBufferAttribute(O,k),M[D+z+8]=s.x,M[D+z+9]=s.y,M[D+z+10]=s.z,M[D+z+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new pt(x,b)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function sv(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var rv={[fu]:"LINEAR_TONE_MAPPING",[pu]:"REINHARD_TONE_MAPPING",[mu]:"CINEON_TONE_MAPPING",[ma]:"ACES_FILMIC_TONE_MAPPING",[_u]:"AGX_TONE_MAPPING",[xu]:"NEUTRAL_TONE_MAPPING",[gu]:"CUSTOM_TONE_MAPPING"};function ov(i,t,e,n,s,r){let o=new Ye(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Se;h.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let u=new Vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new qt(h,u),f=new rr(-1,1,1,-1,0,1),g=null,S=null,m=!1,p,v=null,E=[],x=!1;this.setSize=function(b,M){o.setSize(b,M),a!==null&&a.setSize(b,M),l!==null&&l.setSize(b,M);for(let _=0;_<E.length;_++){let y=E[_];y.setSize&&y.setSize(b,M)}},this.setEffects=function(b){E=b,x=E.length>0&&E[0].isRenderPass===!0;let M=o.width,_=o.height;E.length>0&&a===null&&(a=new Ye(M,_,{type:ze,depthBuffer:!1,stencilBuffer:!1}),l=new Ye(M,_,{type:ze,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&E.some(R=>R.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new Ci(M,_),r===!0&&(c.format=Ii,c.type=ls)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let R=0;R<E.length;R++){let A=E[R];A.setSize&&A.setSize(M,_),y&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,M){if(m||b.toneMapping===Bi&&E.length===0)return!1;if(v=M,M!==null){let _=M.width,y=M.height;(o.width!==_||o.height!==y)&&this.setSize(_,y)}return x===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=Bi,!0},this.hasRenderPass=function(){return x},this.end=function(b,M){b.toneMapping=p,m=!0;let _=o,y=a;for(let R=0;R<E.length;R++){let A=E[R];A.enabled!==!1&&(A.render(b,y,_,M),A.needsSwap!==!1&&(_=y,y=y===a?l:a))}if(g!==b.outputColorSpace||S!==b.toneMapping){g=b.outputColorSpace,S=b.toneMapping,u.defines={},Me.getTransfer(g)===Re&&(u.defines.SRGB_TRANSFER="");let R=rv[S];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(v),b.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Xp=new Ln,qp=new Ci(1,1),Yp=new qo(1),$p=new Bo,Zp=new Ll,Jp=new Wo,Ep=[],Tp=[],wp=new Float32Array(16),Ap=new Float32Array(9),Rp=new Float32Array(4);function uo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ep[s];if(r===void 0&&(r=new Float32Array(s),Ep[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jc(i,t){let e=Tp[t];e===void 0&&(e=new Int32Array(t),Tp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function av(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function uv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Rp.set(n),i.uniformMatrix2fv(this.addr,!1,Rp),cn(e,n)}}function dv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Ap.set(n),i.uniformMatrix3fv(this.addr,!1,Ap),cn(e,n)}}function fv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;wp.set(n),i.uniformMatrix4fv(this.addr,!1,wp),cn(e,n)}}function pv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function xv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function Qc(i){return i.version===0&&(i.compareFunction=Pu,i.needsUpdate=!0),i}function Sv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qc(qp):r=Xp,e.setTexture2D(t||r,s)}function bv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zp,s)}function Ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qc(Yp):r=Jp,e.setTextureCube(t||r,s)}function Tv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$p,s)}function wv(i){switch(i){case 5126:return av;case 35664:return lv;case 35665:return cv;case 35666:return hv;case 35674:return uv;case 35675:return dv;case 35676:return fv;case 5124:case 35670:return pv;case 35667:case 35671:return mv;case 35668:case 35672:return gv;case 35669:case 35673:return _v;case 5125:return xv;case 36294:return yv;case 36295:return vv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Tv}}function Av(i,t){i.uniform1fv(this.addr,t)}function Rv(i,t){let e=uo(t,this.size,2);i.uniform2fv(this.addr,e)}function Cv(i,t){let e=uo(t,this.size,3);i.uniform3fv(this.addr,e)}function Pv(i,t){let e=uo(t,this.size,4);i.uniform4fv(this.addr,e)}function Iv(i,t){let e=uo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Lv(i,t){let e=uo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Dv(i,t){let e=uo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Nv(i,t){i.uniform1iv(this.addr,t)}function Uv(i,t){i.uniform2iv(this.addr,t)}function Fv(i,t){i.uniform3iv(this.addr,t)}function Ov(i,t){i.uniform4iv(this.addr,t)}function Bv(i,t){i.uniform1uiv(this.addr,t)}function zv(i,t){i.uniform2uiv(this.addr,t)}function Hv(i,t){i.uniform3uiv(this.addr,t)}function kv(i,t){i.uniform4uiv(this.addr,t)}function Gv(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Qc(qp):o=Xp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Vv(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zp,r[o])}function Wv(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Qc(Yp):o=Jp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Xv(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$p,r[o])}function qv(i){switch(i){case 5126:return Av;case 35664:return Rv;case 35665:return Cv;case 35666:return Pv;case 35674:return Iv;case 35675:return Lv;case 35676:return Dv;case 5124:case 35670:return Nv;case 35667:case 35671:return Uv;case 35668:case 35672:return Fv;case 35669:case 35673:return Ov;case 5125:return Bv;case 36294:return zv;case 36295:return Hv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return Xv}}var Zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wv(e.type)}},Ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qv(e.type)}},Ku=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function Cp(i,t){i.seq.push(t),i.map[t.id]=t}function Yv(i,t,e){let n=i.name,s=n.length;for(Yu.lastIndex=0;;){let r=Yu.exec(n),o=Yu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Cp(e,c===void 0?new Zu(a,i,t):new Ju(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ku(a),Cp(e,u)),e=u}}}var co=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Yv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Pp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $v=37297,Zv=0;function Jv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ip=new ae;function Kv(i){Me._getMatrix(Ip,Me.workingColorSpace,i);let t=`mat3( ${Ip.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case Fo:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Jv(i.getShaderSource(t),a)}else return r}function jv(i,t){let e=Kv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qv={[fu]:"Linear",[pu]:"Reinhard",[mu]:"Cineon",[ma]:"ACESFilmic",[_u]:"AgX",[xu]:"Neutral",[gu]:"Custom"};function t1(i,t){let e=Qv[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jc=new U;function e1(){Me.getLuminanceCoefficients(Jc);let i=Jc.x.toFixed(4),t=Jc.y.toFixed(4),e=Jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function i1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function s1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ta(i){return i!==""}function Dp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Np(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var r1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(i){return i.replace(r1,o1)}function o1(i,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ju(e)}var a1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Up(i){return i.replace(a1,l1)}function l1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var c1={[or]:"SHADOWMAP_TYPE_PCF",[io]:"SHADOWMAP_TYPE_VSM"};function h1(i){return c1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var u1={[oo]:"ENVMAP_MODE_REFRACTION"};function d1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":u1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var f1={[oc]:"ENVMAP_BLENDING_MULTIPLY",[Kf]:"ENVMAP_BLENDING_MIX",[jf]:"ENVMAP_BLENDING_ADD"};function p1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":f1[i.combine]||"ENVMAP_BLENDING_NONE"}function m1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=h1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=d1(e),u=p1(e),d=n1(e),f=i1(r),g=s.createProgram(),S,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ta).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ta).join(`
`),m.length>0&&(m+=`
`)):(S=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),m=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?pe.tonemapping_pars_fragment:"",e.toneMapping!==Bi?t1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,jv("linearToOutputTexel",e.outputColorSpace),e1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ta).join(`
`)),o=ju(o),o=Dp(o,e),o=Np(o,e),a=ju(a),a=Dp(a,e),a=Np(a,e),o=Up(o),a=Up(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",e.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+S+o,E=p+m+a,x=Pp(s,s.VERTEX_SHADER,v),b=Pp(s,s.FRAGMENT_SHADER,E);s.attachShader(g,x),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(x)||"",O=s.getShaderInfoLog(b)||"",D=L.trim(),k=N.trim(),z=O.trim(),H=!0,tt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,b);else{let Y=Lp(s,x,"vertex"),F=Lp(s,b,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+Y+`
`+F)}else D!==""?se("WebGLProgram: Program Info Log:",D):(k===""||z==="")&&(tt=!1);tt&&(A.diagnostics={runnable:H,programLog:D,vertexShader:{log:k,prefix:S},fragmentShader:{log:z,prefix:m}})}s.deleteShader(x),s.deleteShader(b),_=new co(s,g),y=s1(s,g)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,$v)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=b,this}var g1=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new td(t),e.set(t,n)),n}},td=class{constructor(t){this.id=g1++,this.code=t,this.usedTimes=0}};function _1(i){return i===Fs||i===Ma||i===Sa}function x1(i,t,e,n,s,r){let o=new zo,a=new Qu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,y,R,A,L,N){let O=A.fog,D=L.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=t.get(_.envMap||k,z),tt=d[_.type],Y=n.precision;_.precision!==null&&(Y=n.getMaxPrecision(_.precision),Y!==_.precision&&se("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));let F=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,G=F!==void 0?F.length:0,Z=0;D.morphAttributes.position!==void 0&&(Z=1),D.morphAttributes.normal!==void 0&&(Z=2),D.morphAttributes.color!==void 0&&(Z=3);let gt,V,Et,K;if(tt){let kt=Hi[tt];gt=kt.vertexShader,V=kt.fragmentShader}else{gt=_.vertexShader,V=_.fragmentShader;let kt=a.getVertexShaderStage(_),Ie=a.getFragmentShaderStage(_);a.update(_,kt,Ie),Et=kt.id,K=Ie.id}let _t=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),Pt=L.isInstancedMesh===!0,Ut=L.isBatchedMesh===!0,Nt=!!_.map,Ht=!!_.matcap,Wt=!!H,et=Wt&&H.isPMREMTexture===!0,mt=!!_.aoMap,Mt=!!_.lightMap,It=!!_.bumpMap&&_.wireframe===!1,xt=!!_.normalMap,te=!!_.displacementMap,it=!!_.emissiveMap,Tt=!!_.metalnessMap,At=!!_.roughnessMap,Ct=_.anisotropy>0,B=_.clearcoat>0,Xt=_.diffuseRoughness>0,ht=_.dispersion>0,Kt=_.retroreflectivity>0,Rt=_.iridescence>0,lt=_.sheen>0,ct=_.transmission>0,wt=Ct&&!!_.anisotropyMap,I=B&&!!_.clearcoatMap,w=B&&!!_.clearcoatNormalMap,W=B&&!!_.clearcoatRoughnessMap,st=Xt&&!!_.diffuseRoughnessMap,J=Rt&&!!_.iridescenceMap,St=Rt&&!!_.iridescenceThicknessMap,ut=lt&&!!_.sheenColorMap,j=lt&&!!_.sheenRoughnessMap,rt=!!_.specularMap,Lt=!!_.specularColorMap,P=!!_.specularIntensityMap,X=ct&&!!_.transmissionMap,$=ct&&!!_.thicknessMap,dt=!!_.gradientMap,bt=!!_.alphaMap,ft=_.alphaTest>0,zt=!!_.alphaHash,ce=!!_.extensions,Dt=Bi;_.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(Dt=i.toneMapping);let ie=et?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,me={shaderID:tt,shaderType:_.type,shaderName:_.name,vertexShader:gt,fragmentShader:V,defines:_.defines,customVertexShaderID:Et,customFragmentShaderID:K,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:Ut,batchingColor:Ut&&L._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&L.instanceColor!==null,instancingMorph:Pt&&L.morphTexture!==null,outputColorSpace:_t===null?i.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Nt,matcap:Ht,envMap:Wt,envMapMode:Wt&&H.mapping,envMapPMREM:et,envMapMaxLod:et?ie.length-1:null,envMapSize:et?ie[0].width:null,aoMap:mt,lightMap:Mt,bumpMap:It,normalMap:xt,displacementMap:te,emissiveMap:it,normalMapObjectSpace:xt&&_.normalMapType===ep,normalMapTangentSpace:xt&&_.normalMapType===ba,packedNormalMap:xt&&_.normalMapType===ba&&_1(_.normalMap.format),metalnessMap:Tt,roughnessMap:At,anisotropy:Ct,anisotropyMap:wt,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:Xt,diffuseRoughnessMap:st,dispersion:ht,retroreflection:Kt,iridescence:Rt,iridescenceMap:J,iridescenceThicknessMap:St,sheen:lt,sheenColorMap:ut,sheenRoughnessMap:j,specularMap:rt,specularColorMap:Lt,specularIntensityMap:P,transmission:ct,transmissionMap:X,thicknessMap:$,gradientMap:dt,opaque:_.transparent===!1&&_.blending===so&&_.alphaToCoverage===!1,alphaMap:bt,alphaTest:ft,alphaHash:zt,combine:_.combine,mapUv:Nt&&f(_.map.channel),aoMapUv:mt&&f(_.aoMap.channel),lightMapUv:Mt&&f(_.lightMap.channel),bumpMapUv:It&&f(_.bumpMap.channel),normalMapUv:xt&&f(_.normalMap.channel),displacementMapUv:te&&f(_.displacementMap.channel),emissiveMapUv:it&&f(_.emissiveMap.channel),metalnessMapUv:Tt&&f(_.metalnessMap.channel),roughnessMapUv:At&&f(_.roughnessMap.channel),anisotropyMapUv:wt&&f(_.anisotropyMap.channel),clearcoatMapUv:I&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:St&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(_.sheenRoughnessMap.channel),specularMapUv:rt&&f(_.specularMap.channel),specularColorMapUv:Lt&&f(_.specularColorMap.channel),specularIntensityMapUv:P&&f(_.specularIntensityMap.channel),transmissionMapUv:X&&f(_.transmissionMap.channel),thicknessMapUv:$&&f(_.thicknessMap.channel),alphaMapUv:bt&&f(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(xt||Ct),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Nt||bt),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&xt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ot,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:Z,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:N.filter(kt=>kt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,decodeVideoTexture:Nt&&_.map.isVideoTexture===!0&&Me.getTransfer(_.map.colorSpace)===Re,decodeVideoTextureEmissive:it&&_.emissiveMap.isVideoTexture===!0&&Me.getTransfer(_.emissiveMap.colorSpace)===Re,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Le,flipSided:_.side===bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ce&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&_.extensions.multiDraw===!0||Ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function S(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)y.push(R),y.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(y,_),p(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function m(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function p(_,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let y=d[_.type],R;if(y){let A=Hi[y];R=$c.clone(A.uniforms)}else R=_.uniforms;return R}function E(_,y){let R=h.get(y);return R!==void 0?++R.usedTimes:(R=new m1(i,y,_,s),c.push(R),h.set(y,R)),R}function x(_){if(--_.usedTimes===0){let y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function M(){a.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:v,acquireProgram:E,releaseProgram:x,releaseShaderCache:b,programs:c,dispose:M}}function y1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function v1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Op(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,S,m,p){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:S,renderOrder:d.renderOrder,z:m,group:p},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=o(d),v.groupOrder=S,v.renderOrder=d.renderOrder,v.z=m,v.group=p),t++,v}function l(d,f,g,S,m,p,v){v.reversedDepth===!0&&(m=-m);let E=a(d,f,g,S,m,p);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):e.push(E)}function c(d,f,g,S,m,p){let v=a(d,f,g,S,m,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||v1),n.length>1&&n.sort(f||Op),s.length>1&&s.sort(f||Op)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function M1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Bp,i.set(n,[o])):s>=r.length?(o=new Bp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function S1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new jt};break;case"SpotLight":e={position:new U,direction:new U,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function b1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var E1=0;function T1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function w1(i){let t=new S1,e=b1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new he,o=new he;function a(c){let h=0,u=0,d=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,g=0,S=0,m=0,p=0,v=0,E=0,x=0,b=0,M=0,_=0,y=0,R=0,A=0;c.sort(T1);for(let N=0,O=c.length;N<O;N++){let D=c[N],k=D.color,z=D.intensity,H=D.distance,tt=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Fs?tt=D.shadow.map.texture:tt=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*z,u+=k.g*z,d+=k.b*z;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(D.sh.coefficients[Y],z);A++}else if(D.isSunLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let F=D.shadow,G=e.get(D);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[g]=G,n.sunShadowMap[g]=tt;let Z=F.getViewportCount();for(let gt=0;gt<Z;gt++)n.sunShadowMatrix[S+gt]=F.getMatrix(gt),n.sunShadowCascade[S+gt]=F._cascadeData[gt];S+=Z,g++}n.sun[f]=Y,f++}else if(D.isDirectionalLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let F=D.shadow,G=e.get(D);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=tt,n.directionalShadowMatrix[m]=D.shadow.matrix,b++}n.directional[m]=Y,m++}else if(D.isSpotLight){let Y=t.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(k).multiplyScalar(z),Y.distance=H,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,n.spot[v]=Y;let F=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,F.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[v]=F.matrix,D.castShadow){let G=e.get(D);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=tt,_++}v++}else if(D.isRectAreaLight){let Y=t.get(D);Y.color.copy(k).multiplyScalar(z),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),n.rectArea[E]=Y,E++}else if(D.isPointLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let F=D.shadow,G=e.get(D);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,G.shadowCameraNear=F.camera.near,G.shadowCameraFar=F.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=tt,n.pointShadowMatrix[p]=D.shadow.matrix,M++}n.point[p]=Y,p++}else if(D.isHemisphereLight){let Y=t.get(D);Y.skyColor.copy(D.color).multiplyScalar(z),Y.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[x]=Y,x++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==p||L.spotLength!==v||L.rectAreaLength!==E||L.hemiLength!==x||L.numSunShadows!==g||L.numDirectionalShadows!==b||L.numPointShadows!==M||L.numSpotShadows!==_||L.numSpotMaps!==y||L.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=E,n.point.length=p,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+y-R,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,L.sunLength=f,L.directionalLength=m,L.pointLength=p,L.spotLength=v,L.rectAreaLength=E,L.hemiLength=x,L.numSunShadows=g,L.numDirectionalShadows=b,L.numPointShadows=M,L.numSpotShadows=_,L.numSpotMaps=y,L.numLightProbes=A,n.version=E1++)}function l(c,h){let u=0,d=0,f=0,g=0,S=0,m=0,p=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let x=c[v];if(x.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(p),u++}else if(x.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(x.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),g++}else if(x.isRectAreaLight){let b=n.rectArea[S];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),S++}else if(x.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function zp(i){let t=new w1(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function A1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new zp(i),t.set(s,[a])):r>=o.length?(a=new zp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var R1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C1=`uniform sampler2D shadow_pass;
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
}`,P1=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],I1=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Hp=new he,Ea=new U,$u=new U;function L1(i,t,e){let n=new Rs,s=new pt,r=new pt,o=new Ce,a=new Wl,l=new Xl,c={},h=e.maxTextureSize,u={[os]:bn,[bn]:os,[Le]:Le},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:R1,fragmentShader:C1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Se;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new qt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=or;let p=this.type;this.render=function(M,_,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Nf&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=or);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(as),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=p!==this.type;O&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=M.length;D<k;D++){let z=M[D],H=z.shadow;if(H===void 0){se("WebGLShadowMap:",z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let tt=H.getFrameExtents();s.multiply(tt),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,H.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||O===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===io){if(z.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Ye(s.x,s.y,{format:Fs,type:ze,minFilter:We,magFilter:We,generateMipmaps:!1}),H.map.texture.name=z.name+".shadowMap",H.map.depthTexture=new Ci(s.x,s.y,qn),H.map.depthTexture.name=z.name+".shadowMapDepth",H.map.depthTexture.format=es,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=xn,H.map.depthTexture.magFilter=xn}else z.isPointLight?(H.map=new wa(s.x),H.map.depthTexture=new qo(s.x,Pi)):(H.map=new Ye(s.x,s.y),H.map.depthTexture=new Ci(s.x,s.y,Pi)),H.map.depthTexture.name=z.name+".shadowMap",H.map.depthTexture.format=es,this.type===or?(H.map.depthTexture.compareFunction=Y?Cu:Ru,H.map.depthTexture.minFilter=We,H.map.depthTexture.magFilter=We):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=xn,H.map.depthTexture.magFilter=xn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let F=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();z.isPointLight!==!0&&H.updateMatrices(z,y);let G=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:y.layers;for(let Z=0;Z<F;Z++){let gt=H.getCamera(Z);if(z.isPointLight){let V=H.camera,Et=H.matrix,K=z.distance||V.far;K!==V.far&&(V.far=K,V.updateProjectionMatrix()),Ea.setFromMatrixPosition(z.matrixWorld),V.position.copy(Ea),$u.copy(V.position),$u.add(P1[Z]),V.up.copy(I1[Z]),V.lookAt($u),V.updateMatrixWorld(),Et.makeTranslation(-Ea.x,-Ea.y,-Ea.z),Hp.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Hp,V.coordinateSystem,V.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(H.map),i.clear());let V=H.getViewport(Z);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),N.viewport(o)}n=H.getFrustum(Z),x(_,y,gt,z,G,this.type)}H.isPointLightShadow!==!0&&this.type===io&&v(H,y),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(R,A,L)};function v(M,_){let y=t.update(S);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ye(s.x,s.y,{format:Fs,type:ze}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,y,d,S,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,y,f,S,null)}function E(M,_,y,R){let A=null,L=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)A=L;else if(A=y.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=A.uuid,O=_.uuid,D=c[N];D===void 0&&(D={},c[N]=D);let k=D[O];k===void 0&&(k=A.clone(),D[O]=k,_.addEventListener("dispose",b)),A=k}if(A.visible=_.visible,A.wireframe=_.wireframe,R===io?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=y}return A}function x(M,_,y,R,A,L){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===io)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let D=t.update(M),k=M.material;if(Array.isArray(k)){let z=D.groups;for(let H=0,tt=z.length;H<tt;H++){let Y=z[H],F=k[Y.materialIndex];if(F&&F.visible){let G=E(M,F,R,L);M.onBeforeShadow(i,M,_,y,D,G,Y),i.renderBufferDirect(y,null,D,G,M,Y),M.onAfterShadow(i,M,_,y,D,G,Y)}}}else if(k.visible){let z=E(M,k,R,L);M.onBeforeShadow(i,M,_,y,D,z,null),i.renderBufferDirect(y,null,D,z,M,null),M.onAfterShadow(i,M,_,y,D,z,null)}}let O=M.children;for(let D=0,k=O.length;D<k;D++)x(O[D],_,y,R,A,L)}function b(M){M.target.removeEventListener("dispose",b);for(let y in c){let R=c[y],A=M.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function D1(i,t){function e(){let P=!1,X=new Ce,$=null,dt=new Ce(0,0,0,0);return{setMask:function(bt){$!==bt&&!P&&(i.colorMask(bt,bt,bt,bt),$=bt)},setLocked:function(bt){P=bt},setClear:function(bt,ft,zt,ce,Dt){Dt===!0&&(bt*=ce,ft*=ce,zt*=ce),X.set(bt,ft,zt,ce),dt.equals(X)===!1&&(i.clearColor(bt,ft,zt,ce),dt.copy(X))},reset:function(){P=!1,$=null,dt.set(-1,0,0,0)}}}function n(){let P=!1,X=!1,$=null,dt=null,bt=null;return{setReversed:function(ft){if(X!==ft){let zt=t.get("EXT_clip_control");ft?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),X=ft;let ce=bt;bt=null,this.setClear(ce)}},getReversed:function(){return X},setTest:function(ft){ft?ot(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(ft){$!==ft&&!P&&(i.depthMask(ft),$=ft)},setFunc:function(ft){if(X&&(ft=up[ft]),dt!==ft){switch(ft){case Sl:i.depthFunc(i.NEVER);break;case bl:i.depthFunc(i.ALWAYS);break;case El:i.depthFunc(i.LESS);break;case kr:i.depthFunc(i.LEQUAL);break;case Tl:i.depthFunc(i.EQUAL);break;case wl:i.depthFunc(i.GEQUAL);break;case Al:i.depthFunc(i.GREATER);break;case Rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=ft}},setLocked:function(ft){P=ft},setClear:function(ft){bt!==ft&&(bt=ft,X&&(ft=1-ft),i.clearDepth(ft))},reset:function(){P=!1,$=null,dt=null,bt=null,X=!1}}}function s(){let P=!1,X=null,$=null,dt=null,bt=null,ft=null,zt=null,ce=null,Dt=null;return{setTest:function(ie){P||(ie?ot(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(ie){X!==ie&&!P&&(i.stencilMask(ie),X=ie)},setFunc:function(ie,me,kt){($!==ie||dt!==me||bt!==kt)&&(i.stencilFunc(ie,me,kt),$=ie,dt=me,bt=kt)},setOp:function(ie,me,kt){(ft!==ie||zt!==me||ce!==kt)&&(i.stencilOp(ie,me,kt),ft=ie,zt=me,ce=kt)},setLocked:function(ie){P=ie},setClear:function(ie){Dt!==ie&&(i.clearStencil(ie),Dt=ie)},reset:function(){P=!1,X=null,$=null,dt=null,bt=null,ft=null,zt=null,ce=null,Dt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],S=null,m=!1,p=null,v=null,E=null,x=null,b=null,M=null,_=null,y=new jt(0,0,0),R=0,A=!1,L=null,N=null,O=null,D=null,k=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,tt=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=tt>=1):Y.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=tt>=2);let F=null,G={},Z=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),V=new Ce().fromArray(Z),Et=new Ce().fromArray(gt);function K(P,X,$,dt){let bt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(P,ft),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<$;zt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(X+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return ft}let _t={};_t[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(kr),It(!1),xt(cu),ot(i.CULL_FACE),mt(as);function ot(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Pt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ut(P,X){return d[P]!==X?(i.bindFramebuffer(P,X),d[P]=X,P===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=X),P===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=X),!0):!1}function Nt(P,X){let $=g,dt=!1;if(P){$=f.get(X),$===void 0&&($=[],f.set(X,$));let bt=P.textures;if($.length!==bt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,zt=bt.length;ft<zt;ft++)$[ft]=i.COLOR_ATTACHMENT0+ft;$.length=bt.length,dt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,dt=!0);dt&&i.drawBuffers($)}function Ht(P){return S!==P?(i.useProgram(P),S=P,!0):!1}let Wt={[ar]:i.FUNC_ADD,[Uf]:i.FUNC_SUBTRACT,[Ff]:i.FUNC_REVERSE_SUBTRACT};Wt[Of]=i.MIN,Wt[Bf]=i.MAX;let et={[zf]:i.ZERO,[ro]:i.ONE,[Hf]:i.SRC_COLOR,[du]:i.SRC_ALPHA,[qf]:i.SRC_ALPHA_SATURATE,[Wf]:i.DST_COLOR,[Gf]:i.DST_ALPHA,[kf]:i.ONE_MINUS_SRC_COLOR,[pa]:i.ONE_MINUS_SRC_ALPHA,[Xf]:i.ONE_MINUS_DST_COLOR,[Vf]:i.ONE_MINUS_DST_ALPHA,[Yf]:i.CONSTANT_COLOR,[$f]:i.ONE_MINUS_CONSTANT_COLOR,[Zf]:i.CONSTANT_ALPHA,[Jf]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(P,X,$,dt,bt,ft,zt,ce,Dt,ie){if(P===as){m===!0&&(Pt(i.BLEND),m=!1);return}if(m===!1&&(ot(i.BLEND),m=!0),P!==rc){if(P!==p||ie!==A){if((v!==ar||b!==ar)&&(i.blendEquation(i.FUNC_ADD),v=ar,b=ar),ie)switch(P){case so:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case an:i.blendFunc(i.ONE,i.ONE);break;case hu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",P);break}else switch(P){case so:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case an:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hu:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uu:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",P);break}E=null,x=null,M=null,_=null,y.set(0,0,0),R=0,p=P,A=ie}return}bt=bt||X,ft=ft||$,zt=zt||dt,(X!==v||bt!==b)&&(i.blendEquationSeparate(Wt[X],Wt[bt]),v=X,b=bt),($!==E||dt!==x||ft!==M||zt!==_)&&(i.blendFuncSeparate(et[$],et[dt],et[ft],et[zt]),E=$,x=dt,M=ft,_=zt),(ce.equals(y)===!1||Dt!==R)&&(i.blendColor(ce.r,ce.g,ce.b,Dt),y.copy(ce),R=Dt),p=P,A=!1}function Mt(P,X){P.side===Le?Pt(i.CULL_FACE):ot(i.CULL_FACE);let $=P.side===bn;X&&($=!$),It($),P.blending===so&&P.transparent===!1?mt(as):mt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let dt=P.stencilWrite;a.setTest(dt),dt&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),it(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function xt(P){P!==Lf?(ot(i.CULL_FACE),P!==N&&(P===cu?i.cullFace(i.BACK):P===Df?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),N=P}function te(P){P!==O&&(H&&i.lineWidth(P),O=P)}function it(P,X,$){P?(ot(i.POLYGON_OFFSET_FILL),(D!==X||k!==$)&&(D=X,k=$,o.getReversed()&&(X=-X,$=-$),i.polygonOffset(X,$))):Pt(i.POLYGON_OFFSET_FILL)}function Tt(P){P?ot(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function At(P){P===void 0&&(P=i.TEXTURE0+z-1),F!==P&&(i.activeTexture(P),F=P)}function Ct(P,X,$){$===void 0&&(F===null?$=i.TEXTURE0+z-1:$=F);let dt=G[$];dt===void 0&&(dt={type:void 0,texture:void 0},G[$]=dt),(dt.type!==P||dt.texture!==X)&&(F!==$&&(i.activeTexture($),F=$),i.bindTexture(P,X||_t[P]),dt.type=P,dt.texture=X)}function B(){let P=G[F];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Xt(){try{i.compressedTexImage2D(...arguments)}catch(P){re("WebGLState:",P)}}function ht(){try{i.compressedTexImage3D(...arguments)}catch(P){re("WebGLState:",P)}}function Kt(){try{i.texSubImage2D(...arguments)}catch(P){re("WebGLState:",P)}}function Rt(){try{i.texSubImage3D(...arguments)}catch(P){re("WebGLState:",P)}}function lt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){re("WebGLState:",P)}}function ct(){try{i.compressedTexSubImage3D(...arguments)}catch(P){re("WebGLState:",P)}}function wt(){try{i.texStorage2D(...arguments)}catch(P){re("WebGLState:",P)}}function I(){try{i.texStorage3D(...arguments)}catch(P){re("WebGLState:",P)}}function w(){try{i.texImage2D(...arguments)}catch(P){re("WebGLState:",P)}}function W(){try{i.texImage3D(...arguments)}catch(P){re("WebGLState:",P)}}function st(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function J(P,X){u[P]!==X&&(i.pixelStorei(P,X),u[P]=X)}function St(P){V.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),V.copy(P))}function ut(P){Et.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Et.copy(P))}function j(P,X){let $=c.get(X);$===void 0&&($=new WeakMap,c.set(X,$));let dt=$.get(P);dt===void 0&&(dt=i.getUniformBlockIndex(X,P.name),i.uniformBlockBinding(X,dt,dt),$.set(P,dt))}function rt(P,X,$){let bt=c.get(X).get(P);l[bt]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,bt,$),l[bt]=$)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},F=null,G={},d={},l={},f=new WeakMap,g=[],S=null,m=!1,p=null,v=null,E=null,x=null,b=null,M=null,_=null,y=new jt(0,0,0),R=0,A=!1,L=null,N=null,O=null,D=null,k=null,V.set(0,0,i.canvas.width,i.canvas.height),Et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Pt,bindFramebuffer:Ut,drawBuffers:Nt,useProgram:Ht,setBlending:mt,setMaterial:Mt,setFlipSided:It,setCullFace:xt,setLineWidth:te,setPolygonOffset:it,setScissorTest:Tt,activeTexture:At,bindTexture:Ct,unbindTexture:B,compressedTexImage2D:Xt,compressedTexImage3D:ht,texImage2D:w,texImage3D:W,pixelStorei:J,getParameter:st,updateUBOMapping:j,uniformBlockBinding:rt,texStorage2D:wt,texStorage3D:I,texSubImage2D:Kt,texSubImage3D:Rt,compressedTexSubImage2D:lt,compressedTexSubImage3D:ct,scissor:St,viewport:ut,reset:Lt}}function N1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,S=new FinalizationRegistry(I=>g.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,w){return m?new OffscreenCanvas(I,w):Wr("canvas")}function v(I,w,W){let st=1,J=wt(I);if((J.width>W||J.height>W)&&(st=W/Math.max(J.width,J.height)),st<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let St=Math.floor(st*J.width),ut=Math.floor(st*J.height);d===void 0&&(d=p(St,ut));let j=w?p(St,ut):d;return j.width=St,j.height=ut,j.getContext("2d").drawImage(I,0,0,St,ut),se("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+St+"x"+ut+")."),j}else return"data"in I&&se("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),I;return I}function E(I){return I.generateMipmaps}function x(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,w,W,st,J,St=!1){if(I!==null){if(i[I]!==void 0)return i[I];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ut;st&&(ut=t.get("EXT_texture_norm16"),ut||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=w;if(w===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8),W===i.UNSIGNED_SHORT&&ut&&(j=ut.R16_EXT),W===i.SHORT&&ut&&(j=ut.R16_SNORM_EXT)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),w===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8),W===i.UNSIGNED_SHORT&&ut&&(j=ut.RG16_EXT),W===i.SHORT&&ut&&(j=ut.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),w===i.RGB&&(W===i.UNSIGNED_SHORT&&ut&&(j=ut.RGB16_EXT),W===i.SHORT&&ut&&(j=ut.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),w===i.RGBA){let rt=St?Fo:Me.getTransfer(J);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=rt===Re?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ut&&(j=ut.RGBA16_EXT),W===i.SHORT&&ut&&(j=ut.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(I,w){let W;return I?w===null||w===Pi||w===ls?W=i.DEPTH24_STENCIL8:w===qn?W=i.DEPTH32F_STENCIL8:w===lo&&(W=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Pi||w===ls?W=i.DEPTH_COMPONENT24:w===qn?W=i.DEPTH_COMPONENT32F:w===lo&&(W=i.DEPTH_COMPONENT16),W}function y(I,w){return E(I)===!0||I.isFramebufferTexture&&I.minFilter!==xn&&I.minFilter!==We?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function R(I){let w=new WeakRef(I);n.get(I).__ref=w,g.add(w),S.register(I,w,w)}function A(I){let w=n.get(I).__ref;w!==void 0&&(g.delete(w),S.unregister(w))}function L(I){O(I.target)}function N(I){D(I.target)}function O(I){I.removeEventListener("dispose",L),A(I),z(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function D(I){I.removeEventListener("dispose",N),A(I),tt(I)}function k(){for(let I of g){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):O(w))}g.clear(),u.clear()}function z(I){let w=n.get(I);if(w.__webglInit===void 0)return;let W=I.source,st=f.get(W);if(st){let J=st[w.__cacheKey];J.usedTimes--,J.usedTimes===0&&H(I),Object.keys(st).length===0&&f.delete(W)}n.remove(I)}function H(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let W=I.source,st=f.get(W);delete st[w.__cacheKey],o.memory.textures--}function tt(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&O(W),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let St=0;St<w.__webglFramebuffer[J].length;St++)i.deleteFramebuffer(w.__webglFramebuffer[J][St]);else i.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)i.deleteFramebuffer(w.__webglFramebuffer[J]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let st=I.textures;for(let J=0,St=st.length;J<St;J++){let ut=n.get(st[J]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(st[J])}n.remove(I)}let Y=0;function F(){Y=0}function G(){return Y}function Z(I){Y=I}function gt(){let I=Y;return I>=s.maxTextures&&se("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,I}function V(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function Et(I,w){let W=n.get(I);if(I.isVideoTexture&&lt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let st=I.image;if(st===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(W,I,w);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function K(I,w){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Mt(W,I,w);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function _t(I,w){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Mt(W,I,w);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function ot(I,w){let W=n.get(I);if(I.version>0&&W.__version!==I.version){It(W,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}let Pt={[ts]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[Gr]:i.MIRRORED_REPEAT},Ut={[xn]:i.NEAREST,[Qf]:i.NEAREST_MIPMAP_NEAREST,[ga]:i.NEAREST_MIPMAP_LINEAR,[We]:i.LINEAR,[lc]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},Nt={[ip]:i.NEVER,[Pu]:i.ALWAYS,[sp]:i.LESS,[Ru]:i.LEQUAL,[rp]:i.EQUAL,[Cu]:i.GEQUAL,[op]:i.GREATER,[ap]:i.NOTEQUAL};function Ht(I,w){if(w.type===qn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===We||w.magFilter===lc||w.magFilter===ga||w.magFilter===Jn||w.minFilter===We||w.minFilter===lc||w.minFilter===ga||w.minFilter===Jn)&&se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Pt[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Pt[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Pt[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ut[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ut[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Nt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===xn||w.minFilter!==ga&&w.minFilter!==Jn||w.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Wt(I,w){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",L),R(w));let st=w.source,J=f.get(st);J===void 0&&(J={},f.set(st,J));let St=V(w);if(St!==I.__cacheKey){J[St]===void 0&&(J[St]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),J[St].usedTimes++;let ut=J[I.__cacheKey];ut!==void 0&&(J[I.__cacheKey].usedTimes--,ut.usedTimes===0&&H(w)),I.__cacheKey=St,I.__webglTexture=J[St].texture}return W}function et(I,w,W){return Math.floor(Math.floor(I/W)/w)}function mt(I,w,W,st){let St=I.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,W,st,w.data);else{St.sort((P,X)=>P.start-X.start);let ut=0;for(let P=1;P<St.length;P++){let X=St[ut],$=St[P],dt=X.start+X.count,bt=et($.start,w.width,4),ft=et(X.start,w.width,4);$.start<=dt+1&&bt===ft&&et($.start+$.count-1,w.width,4)===bt?X.count=Math.max(X.count,$.start+$.count-X.start):(++ut,St[ut]=$)}St.length=ut+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),Lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let P=0,X=St.length;P<X;P++){let $=St[P],dt=Math.floor($.start/4),bt=Math.ceil($.count/4),ft=dt%w.width,zt=Math.floor(dt/w.width),ce=bt,Dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,zt),e.texSubImage2D(i.TEXTURE_2D,0,ft,zt,ce,Dt,W,st,w.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt)}}function Mt(I,w,W){let st=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(st=i.TEXTURE_3D);let J=Wt(I,w),St=w.source;e.bindTexture(st,I.__webglTexture,i.TEXTURE0+W);let ut=n.get(St);if(St.version!==ut.__version||J===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Dt=Me.getPrimaries(Me.workingColorSpace),ie=w.colorSpace===jn?null:Me.getPrimaries(w.colorSpace),me=w.colorSpace===jn||Dt===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let rt=v(w.image,!1,s.maxTextureSize);rt=ct(w,rt);let Lt=r.convert(w.format,w.colorSpace),P=r.convert(w.type),X=M(w.internalFormat,Lt,P,w.normalized,w.colorSpace,w.isVideoTexture);Ht(st,w);let $,dt=w.mipmaps,bt=w.isVideoTexture!==!0,ft=ut.__version===void 0||J===!0,zt=St.dataReady,ce=y(w,rt);if(w.isDepthTexture)X=_(w.format===Ii,w.type),ft&&(bt?e.texStorage2D(i.TEXTURE_2D,1,X,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,X,rt.width,rt.height,0,Lt,P,null));else if(w.isDataTexture)if(dt.length>0){bt&&ft&&e.texStorage2D(i.TEXTURE_2D,ce,X,dt[0].width,dt[0].height);for(let Dt=0,ie=dt.length;Dt<ie;Dt++)$=dt[Dt],bt?zt&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,$.width,$.height,Lt,P,$.data):e.texImage2D(i.TEXTURE_2D,Dt,X,$.width,$.height,0,Lt,P,$.data);w.generateMipmaps=!1}else bt?(ft&&e.texStorage2D(i.TEXTURE_2D,ce,X,rt.width,rt.height),zt&&mt(w,rt,Lt,P)):e.texImage2D(i.TEXTURE_2D,0,X,rt.width,rt.height,0,Lt,P,rt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){bt&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,X,dt[0].width,dt[0].height,rt.depth);for(let Dt=0,ie=dt.length;Dt<ie;Dt++)if($=dt[Dt],w.format!==ci)if(Lt!==null)if(bt){if(zt)if(w.layerUpdates.size>0){let me=ku($.width,$.height,w.format,w.type);for(let kt of w.layerUpdates){let Ie=$.data.subarray(kt*me/$.data.BYTES_PER_ELEMENT,(kt+1)*me/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,kt,$.width,$.height,1,Lt,Ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,0,$.width,$.height,rt.depth,Lt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Dt,X,$.width,$.height,rt.depth,0,$.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Dt,0,0,0,$.width,$.height,rt.depth,Lt,P,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Dt,X,$.width,$.height,rt.depth,0,Lt,P,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{bt&&ft&&e.texStorage2D(i.TEXTURE_2D,ce,X,dt[0].width,dt[0].height);for(let Dt=0,ie=dt.length;Dt<ie;Dt++)$=dt[Dt],w.format!==ci?Lt!==null?bt?zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Dt,0,0,$.width,$.height,Lt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,Dt,X,$.width,$.height,0,$.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?zt&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,$.width,$.height,Lt,P,$.data):e.texImage2D(i.TEXTURE_2D,Dt,X,$.width,$.height,0,Lt,P,$.data)}else if(w.isDataArrayTexture)if(bt){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,X,rt.width,rt.height,rt.depth),zt)if(w.layerUpdates.size>0){let Dt=ku(rt.width,rt.height,w.format,w.type);for(let ie of w.layerUpdates){let me=rt.data.subarray(ie*Dt/rt.data.BYTES_PER_ELEMENT,(ie+1)*Dt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,rt.width,rt.height,1,Lt,P,me)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Lt,P,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,X,rt.width,rt.height,rt.depth,0,Lt,P,rt.data);else if(w.isData3DTexture)bt?(ft&&e.texStorage3D(i.TEXTURE_3D,ce,X,rt.width,rt.height,rt.depth),zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Lt,P,rt.data)):e.texImage3D(i.TEXTURE_3D,0,X,rt.width,rt.height,rt.depth,0,Lt,P,rt.data);else if(w.isFramebufferTexture){if(ft)if(bt)e.texStorage2D(i.TEXTURE_2D,ce,X,rt.width,rt.height);else{let Dt=rt.width,ie=rt.height;for(let me=0;me<ce;me++)e.texImage2D(i.TEXTURE_2D,me,X,Dt,ie,0,Lt,P,null),Dt>>=1,ie>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let Dt=i.canvas;if(Dt.hasAttribute("layoutsubtree")||Dt.setAttribute("layoutsubtree","true"),rt.parentNode!==Dt){Dt.appendChild(rt),u.add(w),Dt.onpaint=ie=>{let me=ie.changedElements;for(let kt of u)me.includes(kt.image)&&(kt.needsUpdate=!0)},Dt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,rt);else{let me=i.RGBA,kt=i.RGBA,Ie=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,me,kt,Ie,rt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(bt&&ft){let Dt=wt(dt[0]);e.texStorage2D(i.TEXTURE_2D,ce,X,Dt.width,Dt.height)}for(let Dt=0,ie=dt.length;Dt<ie;Dt++)$=dt[Dt],bt?zt&&e.texSubImage2D(i.TEXTURE_2D,Dt,0,0,Lt,P,$):e.texImage2D(i.TEXTURE_2D,Dt,X,Lt,P,$);w.generateMipmaps=!1}else if(bt){if(ft){let Dt=wt(rt);e.texStorage2D(i.TEXTURE_2D,ce,X,Dt.width,Dt.height)}zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,P,rt)}else e.texImage2D(i.TEXTURE_2D,0,X,Lt,P,rt);E(w)&&w.mipmapsAutoUpdate===!0&&x(st),ut.__version=St.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function It(I,w,W){if(w.image.length!==6)return;let st=Wt(I,w),J=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let St=n.get(J);if(J.version!==St.__version||st===!0){e.activeTexture(i.TEXTURE0+W);let ut=Me.getPrimaries(Me.workingColorSpace),j=w.colorSpace===jn?null:Me.getPrimaries(w.colorSpace),rt=w.colorSpace===jn||ut===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let Lt=w.isCompressedTexture||w.image[0].isCompressedTexture,P=w.image[0]&&w.image[0].isDataTexture,X=[];for(let kt=0;kt<6;kt++)!Lt&&!P?X[kt]=v(w.image[kt],!0,s.maxCubemapSize):X[kt]=P?w.image[kt].image:w.image[kt],X[kt]=ct(w,X[kt]);let $=X[0],dt=r.convert(w.format,w.colorSpace),bt=r.convert(w.type),ft=M(w.internalFormat,dt,bt,w.normalized,w.colorSpace),zt=w.isVideoTexture!==!0,ce=St.__version===void 0||st===!0,Dt=J.dataReady,ie=y(w,$);Ht(i.TEXTURE_CUBE_MAP,w);let me;if(w.isDepthTexture){if(ft=_(w.format===Ii,w.type),ce)if(zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,$.width,$.height);else for(let kt=0;kt<6;kt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,ft,$.width,$.height,0,dt,bt,null)}else if(Lt){zt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,ft,$.width,$.height);for(let kt=0;kt<6;kt++){me=X[kt].mipmaps;for(let Ie=0;Ie<me.length;Ie++){let mn=me[Ie];w.format!==ci?dt!==null?zt?Dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Ie,0,0,mn.width,mn.height,dt,mn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Ie,ft,mn.width,mn.height,0,mn.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Ie,0,0,mn.width,mn.height,dt,bt,mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Ie,ft,mn.width,mn.height,0,dt,bt,mn.data)}}}else{if(me=w.mipmaps,zt&&ce){me.length>0&&ie++;let kt=wt(X[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,ft,kt.width,kt.height)}for(let kt=0;kt<6;kt++)if(P){zt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,X[kt].width,X[kt].height,dt,bt,X[kt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,ft,X[kt].width,X[kt].height,0,dt,bt,X[kt].data);for(let Ie=0;Ie<me.length;Ie++){let vs=me[Ie].image[kt].image;zt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Ie+1,0,0,vs.width,vs.height,dt,bt,vs.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Ie+1,ft,vs.width,vs.height,0,dt,bt,vs.data)}}else{zt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,dt,bt,X[kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,ft,dt,bt,X[kt]);for(let Ie=0;Ie<me.length;Ie++){let mn=me[Ie];zt?Dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Ie+1,0,0,dt,bt,mn.image[kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Ie+1,ft,dt,bt,mn.image[kt])}}}E(w)&&w.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),St.__version=J.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function xt(I,w,W,st,J,St){let ut=r.convert(W.format,W.colorSpace),j=r.convert(W.type),rt=M(W.internalFormat,ut,j,W.normalized,W.colorSpace),Lt=n.get(w),P=n.get(W);if(P.__renderTarget=w,!Lt.__hasExternalTextures){let X=Math.max(1,w.width>>St),$=Math.max(1,w.height>>St);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,St,rt,X,$,w.depth,0,ut,j,null):e.texImage2D(J,St,rt,X,$,0,ut,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Rt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,J,P.__webglTexture,0,Kt(w)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,J,P.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(I,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let st=w.depthTexture,J=st&&st.isDepthTexture?st.type:null,St=_(w.stencilBuffer,J),ut=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Rt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(w),St,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(w),St,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,St,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,I)}else{let st=w.textures;for(let J=0;J<st.length;J++){let St=st[J],ut=r.convert(St.format,St.colorSpace),j=r.convert(St.type),rt=M(St.internalFormat,ut,j,St.normalized,St.colorSpace);Rt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(w),rt,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(w),rt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,rt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function it(I,w,W){let st=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(w.depthTexture);J.__renderTarget=w;let St=st?w.depthTexture.image[0]:w.depthTexture.image;(!J.__webglTexture||St.width!==w.width||St.height!==w.height)&&(St.width=w.width,St.height=w.height,w.depthTexture.needsUpdate=!0),st?ot(w.depthTexture,0):Et(w.depthTexture,0);let ut=J.__webglTexture,j=Kt(w),rt=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Lt=w.depthTexture.format===Ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===es)Rt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,rt,ut,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,rt,ut,0);else if(w.depthTexture.format===Ii)Rt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,rt,ut,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,rt,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(I){let w=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let st=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),st){let J=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,st.removeEventListener("dispose",J)};st.addEventListener("dispose",J),w.__depthDisposeCallback=J}w.__boundDepthTexture=st}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let st=0;st<6;st++)it(w.__webglFramebuffer[st],I,st);else I.texture.mipmaps.length>0?it(w.__webglFramebuffer[0],I,0):it(w.__webglFramebuffer,I,0);else if(W){w.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[st]),w.__webglDepthbuffer[st]===void 0)w.__webglDepthbuffer[st]=i.createRenderbuffer(),te(w.__webglDepthbuffer[st],I,!1);else{let J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=w.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,St)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),te(w.__webglDepthbuffer,I,!1);else{let J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(I,w,W){let st=n.get(I);w!==void 0&&xt(st.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Tt(I)}function Ct(I){let w=I.texture,W=n.get(I),st=n.get(w);I.addEventListener("dispose",N),R(I);let J=I.textures,St=I.isWebGLCubeRenderTarget===!0,ut=J.length>1;if(ut||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=w.version,o.memory.textures++),St){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let rt=0;rt<w.mipmaps.length;rt++)W.__webglFramebuffer[j][rt]=i.createFramebuffer()}else W.__webglFramebuffer[j]=i.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)W.__webglFramebuffer[j]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ut)for(let j=0,rt=J.length;j<rt;j++){let Lt=n.get(J[j]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Rt(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<J.length;j++){let rt=J[j];W.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let Lt=r.convert(rt.format,rt.colorSpace),P=r.convert(rt.type),X=M(rt.internalFormat,Lt,P,rt.normalized,rt.colorSpace,I.isXRRenderTarget===!0),$=Kt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,X,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,W.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),te(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps.length>0)for(let rt=0;rt<w.mipmaps.length;rt++)xt(W.__webglFramebuffer[j][rt],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,rt);else xt(W.__webglFramebuffer[j],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);E(w)?x(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let j=0,rt=J.length;j<rt;j++){let Lt=J[j],P=n.get(Lt),X=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(X=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,P.__webglTexture),Ht(X,Lt),xt(W.__webglFramebuffer,I,Lt,i.COLOR_ATTACHMENT0+j,X,0),E(Lt)&&x(X)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,st.__webglTexture),Ht(j,w),w.mipmaps.length>0)for(let rt=0;rt<w.mipmaps.length;rt++)xt(W.__webglFramebuffer[rt],I,w,i.COLOR_ATTACHMENT0,j,rt);else xt(W.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,j,0);E(w)?x(j):w.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Tt(I)}function B(I){let w=I.textures;for(let W=0,st=w.length;W<st;W++){let J=w[W];if(E(J)&&J.mipmapsAutoUpdate===!0){let St=b(I),ut=n.get(J).__webglTexture;e.bindTexture(St,ut),x(St),e.unbindTexture()}}}let Xt=[];function ht(I){if(I.samples>0){if(Rt(I)===!1){let w=I.textures,W=I.width,st=I.height,J=i.COLOR_BUFFER_BIT,St=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(I),j=w.length>1;if(j)for(let Lt=0;Lt<w.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Lt=0;Lt<w.length;Lt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[Lt]);let P=n.get(w[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,W,st,0,0,W,st,J,i.NEAREST),l===!0&&(Xt.length=0,Xt.push(i.COLOR_ATTACHMENT0+Lt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Xt.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let Lt=0;Lt<w.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[Lt]);let P=n.get(w[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,P,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Kt(I){return Math.min(s.maxSamples,I.samples)}function Rt(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function lt(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function ct(I,w){let W=I.colorSpace,st=I.format,J=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Ks&&W!==jn&&(Me.getTransfer(W)===Re?(st!==ci||J!==Kn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",W)),w}function wt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=gt,this.resetTextureUnits=F,this.getTextureUnits=G,this.setTextureUnits=Z,this.setTexture2D=Et,this.setTexture2DArray=K,this.setTexture3D=_t,this.setTextureCube=ot,this.rebindTextures=At,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Rt,this.dispose=k}function U1(i,t){function e(n,s=jn){let r,o=Me.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vu)return i.BYTE;if(n===Mu)return i.SHORT;if(n===lo)return i.UNSIGNED_SHORT;if(n===cc)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===ze)return i.HALF_FLOAT;if(n===Eu)return i.ALPHA;if(n===Tu)return i.RGB;if(n===ci)return i.RGBA;if(n===es)return i.DEPTH_COMPONENT;if(n===Ii)return i.DEPTH_STENCIL;if(n===dc)return i.RED;if(n===fc)return i.RED_INTEGER;if(n===Fs)return i.RG;if(n===pc)return i.RG_INTEGER;if(n===mc)return i.RGBA_INTEGER;if(n===_a||n===xa||n===ya||n===va)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gc||n===_c||n===xc||n===yc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vc||n===Mc||n===Sc||n===bc||n===Ec||n===Ma||n===Tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vc||n===Mc)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bc)return r.COMPRESSED_R11_EAC;if(n===Ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ma)return r.COMPRESSED_RG11_EAC;if(n===Tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ac)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ic)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hc||n===kc||n===Gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Hc)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vc||n===Wc||n===Sa||n===Xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var F1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O1=`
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

}`,ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Yo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Un({vertexShader:F1,fragmentShader:O1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new Te(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nd=class extends Ai{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,S=typeof XRWebGLBinding<"u",m=new ed,p={},v=e.getContextAttributes(),E=null,x=null,b=[],M=[],_=new pt,y=null,R=null,A=new Qe;A.viewport=new Ce;let L=new Qe;L.viewport=new Ce;let N=[A,L],O=new ic,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Et=b[V];return Et===void 0&&(Et=new Yr,b[V]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(V){let Et=b[V];return Et===void 0&&(Et=new Yr,b[V]=Et),Et.getGripSpace()},this.getHand=function(V){let Et=b[V];return Et===void 0&&(Et=new Yr,b[V]=Et),Et.getHandSpace()};function z(V){let Et=M.indexOf(V.inputSource);if(Et===-1)return;let K=b[Et];K!==void 0&&(K.update(V.inputSource,V.frame,c||o),K.dispatchEvent({type:V.type,data:V.inputSource}))}function H(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",tt);for(let V=0;V<b.length;V++){let Et=M[V];Et!==null&&(M[V]=null,b[V].disconnect(Et))}D=null,k=null,m.reset();for(let V in p)delete p[V];if(t.setRenderTarget(E),f=null,d=null,u=null,s=null,x=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(_.width,_.height,!1),R!==null){let V=R.camera;V.fov=R.fov,V.zoom=R.zoom,V.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",tt),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,_t=null,ot=null;v.depth&&(ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=v.stencil?Ii:es,_t=v.stencil?ls:Pi);let Pt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Ye(d.textureWidth,d.textureHeight,{format:ci,type:Kn,depthTexture:new Ci(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let K={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ye(f.framebufferWidth,f.framebufferHeight,{format:ci,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(V){for(let Et=0;Et<V.removed.length;Et++){let K=V.removed[Et],_t=M.indexOf(K);_t>=0&&(M[_t]=null,b[_t].disconnect(K))}for(let Et=0;Et<V.added.length;Et++){let K=V.added[Et],_t=M.indexOf(K);if(_t===-1){for(let Pt=0;Pt<b.length;Pt++)if(Pt>=M.length){M.push(K),_t=Pt;break}else if(M[Pt]===null){M[Pt]=K,_t=Pt;break}if(_t===-1)break}let ot=b[_t];ot&&ot.connect(K)}}function Y(V,Et){Et===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Et.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let Et=V.near,K=V.far;m.texture!==null&&(m.depthNear>0&&(Et=m.depthNear),m.depthFar>0&&(K=m.depthFar)),O.near=L.near=A.near=Et,O.far=L.far=A.far=K,(D!==O.near||k!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),D=O.near,k=O.far),O.layers.mask=V.layers.mask|6,A.layers.mask=O.layers.mask&-5,L.layers.mask=O.layers.mask&-3;let _t=V.parent,ot=O.cameras;Y(O,_t);for(let Pt=0;Pt<ot.length;Pt++)Y(ot[Pt],_t);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&V.isPerspectiveCamera&&(R={camera:V,fov:V.fov,zoom:V.zoom}),F(V,O,_t)};function F(V,Et,K){K===null?V.matrix.copy(Et.matrixWorld):(V.matrix.copy(K.matrixWorld),V.matrix.invert(),V.matrix.multiply(Et.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Et.projectionMatrix),V.projectionMatrixInverse.copy(Et.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=js*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(V){return p[V]};let G=null;function Z(V,Et){if(h=Et.getViewerPose(c||o),g=Et,h!==null){let K=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let _t=!1;K.length!==O.cameras.length&&(O.cameras.length=0,_t=!0);for(let Nt=0;Nt<K.length;Nt++){let Ht=K[Nt],Wt=null;if(f!==null)Wt=f.getViewport(Ht);else{let mt=u.getViewSubImage(d,Ht);Wt=mt.viewport,Nt===0&&(t.setRenderTargetTextures(x,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(x))}let et=N[Nt];et===void 0&&(et=new Qe,et.layers.enable(Nt),et.viewport=new Ce,N[Nt]=et),et.matrix.fromArray(Ht.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Ht.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),Nt===0&&(O.matrix.copy(et.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),_t===!0&&O.cameras.push(et)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=n.getBinding();let Nt=u.getDepthInformation(K[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,s.renderState)}if(ot&&ot.includes("camera-access")&&S){t.state.unbindTexture(),u=n.getBinding();for(let Nt=0;Nt<K.length;Nt++){let Ht=K[Nt].camera;if(Ht){let Wt=p[Ht];Wt||(Wt=new Yo,p[Ht]=Wt);let et=u.getCameraImage(Ht);Wt.sourceTexture=et}}}}for(let K=0;K<b.length;K++){let _t=M[K],ot=b[K];_t!==null&&ot!==void 0&&ot.update(_t,Et,c||o)}G&&G(V,Et),Et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Et}),g=null}let gt=new kp;gt.setAnimationLoop(Z),this.setAnimationLoop=function(V){G=V},this.dispose=function(){}}},B1=new he,Kp=new ae;Kp.set(-1,0,0,0,1,0,0,0,1);function z1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Bu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,E,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),S(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),E=v.envMap,x=v.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(B1.makeRotationFromEuler(x)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Kp),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function S(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function H1(i,t,e,n){let s={},r={};function o(v,E){let x=E.program;n.uniformBlockBinding(v,x,s[v.id])}function a(v,E){let x=s[v.id];x===void 0&&(g(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",m));let b=E.program;n.updateUBOMapping(v,b);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let E=i.createBuffer(),x=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,x,b),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],x=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let M=0,_=x.length;M<_;M++){let y=x[M];if(Array.isArray(y))for(let R=0,A=y.length;R<A;R++)h(y[R],M,R,b);else h(y,M,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,x,b){if(d(v,E,x,b)===!0){let M=v.__offset,_=v.value;if(Array.isArray(_)){let y=0;for(let R=0;R<_.length;R++){let A=_[R],L=S(A,!0);u(A,v.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function u(v,E,x){typeof v=="number"||typeof v=="boolean"?E[x]=v:v.isMatrix3?(E[x]=v.elements[0],E[x+1]=v.elements[1],E[x+2]=v.elements[2],E[x+3]=0,E[x+4]=v.elements[3],E[x+5]=v.elements[4],E[x+6]=v.elements[5],E[x+7]=0,E[x+8]=v.elements[6],E[x+9]=v.elements[7],E[x+10]=v.elements[8],E[x+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-x),x):v.toArray(E,x)}function d(v,E,x,b){let M=v.value,_=E+"_"+x;if(Array.isArray(M)){b[_]===void 0&&(b[_]=[]);let y=b[_],R=!1;for(let A=0;A<M.length;A++)f(M[A],y,A)===!0&&(R=!0);return R}return f(M,b,_)}function f(v,E,x){if(E[x]===void 0)return typeof v=="number"||typeof v=="boolean"?E[x]=v:ArrayBuffer.isView(v)?E[x]=v.slice():E[x]=v.clone(),!0;{let b=E[x];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return E[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function g(v){let E=v.uniforms,x=0,b=16;for(let _=0,y=E.length;_<y;_++){let R=Array.isArray(E[_])?E[_]:[E[_]];for(let A=0,L=R.length;A<L;A++){let N=R[A],O=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(E[_])||Array.isArray(N.value),k=x;for(let H=0,tt=O.length;H<tt;H++){let Y=O[H],F=S(Y,D),G=x%b,Z=G%F.boundary,gt=G+Z;x+=Z,gt!==0&&b-gt<F.storage&&(x+=b-gt),H===0&&(k=x),x+=F.storage}let z=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new z((x-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}let M=x%b;return M>0&&(x+=b-M),v.__size=x,v.__cache={},this}function S(v,E){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):se("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(v){let E=v.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var k1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function G1(){return zi===null&&(zi=new is(k1,16,16,Fs,ze),zi.name="DFG_LUT",zi.minFilter=We,zi.magFilter=We,zi.wrapS=mi,zi.wrapT=mi,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var Kc=class{constructor(t={}){let{canvas:e=lp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Kn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let S=f,m=new Set([mc,pc,fc]),p=new Set([Kn,Pi,lo,ls,hc,uc]),v=new Uint32Array(4),E=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},b=null,M=null,_=[],y=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,N=null,O=null,D=null,k=null;this._outputColorSpace=rn;let z=0,H=0,tt=null,Y=-1,F=null,G=new Ce,Z=new Ce,gt=null,V=new jt(0),Et=0,K=e.width,_t=e.height,ot=1,Pt=null,Ut=null,Nt=new Ce(0,0,K,_t),Ht=new Ce(0,0,K,_t),Wt=!1,et=new Rs,mt=new Dl,Mt=!1,It=!1,xt=new he,te=new U,it=new Ce,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function Ct(){return tt===null?ot:1}let B=n;function Xt(C,q){return e.getContext(C,q)}let ht,Kt,Rt,lt,ct,wt,I,w,W,st,J,St,ut,j,rt,Lt,P,X,$,dt,bt,ft,zt;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",me,!1),e.addEventListener("webglcontextcreationerror",kt,!1),B===null){let q="webgl2";if(B=Xt(q,C),B===null)throw Xt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(C){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),re("WebGLRenderer: "+C.message),C}function ce(){ht=new Qy(B),ht.init(),bt=new U1(B,ht),Kt=new Gy(B,ht,t,bt),Rt=new D1(B,ht),Kt.reversedDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),O=B.createFramebuffer(),D=B.createFramebuffer(),k=B.createFramebuffer(),lt=new nv(B),ct=new y1,wt=new N1(B,ht,Rt,ct,Kt,bt,lt),I=new jy(A),w=new s_(B),ft=new Hy(B,w),W=new tv(B,w,lt,ft),st=new sv(B,W,w,ft,lt),X=new iv(B,Kt,wt),rt=new Vy(ct),J=new x1(A,I,ht,Kt,ft,rt),St=new z1(A,ct),ut=new M1,j=new A1(ht),P=new zy(A,I,Rt,st,g,l),Lt=new L1(A,st,Kt),zt=new H1(B,lt,Kt,Rt),$=new ky(B,ht,lt),dt=new ev(B,ht,lt),lt.programs=J.programs,A.capabilities=Kt,A.extensions=ht,A.properties=ct,A.renderLists=ut,A.shadowMap=Lt,A.state=Rt,A.info=lt}S!==Kn&&(R=new ov(S,e.width,e.height,a,s,r));let Dt=new nd(A,B);this.xr=Dt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let C=ht.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ht.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(C){C!==void 0&&(ot=C,this.setSize(K,_t,!1))},this.getSize=function(C){return C.set(K,_t)},this.setSize=function(C,q,at=!0){if(Dt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}K=C,_t=q,e.width=Math.floor(C*ot),e.height=Math.floor(q*ot),at===!0&&(e.style.width=C+"px",e.style.height=q+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(K*ot,_t*ot).floor()},this.setDrawingBufferSize=function(C,q,at){K=C,_t=q,ot=at,e.width=Math.floor(C*at),e.height=Math.floor(q*at),this.setViewport(0,0,C,q)},this.setEffects=function(C){if(S===Kn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let q=0;q<C.length;q++)if(C[q].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(G)},this.getViewport=function(C){return C.copy(Nt)},this.setViewport=function(C,q,at,Q){C.isVector4?Nt.set(C.x,C.y,C.z,C.w):Nt.set(C,q,at,Q),Rt.viewport(G.copy(Nt).multiplyScalar(Ct()).round())},this.getScissor=function(C){return C.copy(Ht)},this.setScissor=function(C,q,at,Q){C.isVector4?Ht.set(C.x,C.y,C.z,C.w):Ht.set(C,q,at,Q),Rt.scissor(Z.copy(Ht).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(C){Rt.setScissorTest(Wt=C)},this.setOpaqueSort=function(C){Pt=C},this.setTransparentSort=function(C){Ut=C},this.getClearColor=function(C){return C.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(C=!0,q=!0,at=!0){let Q=0;if(C){let nt=!1;if(tt!==null){let Bt=tt.texture.format;nt=m.has(Bt)}if(nt){let Bt=tt.texture.type,Yt=p.has(Bt),Ft=P.getClearColor(),Vt=P.getClearAlpha(),ee=Ft.r,ue=Ft.g,ye=Ft.b;Yt?(v[0]=ee,v[1]=ue,v[2]=ye,v[3]=Vt,B.clearBufferuiv(B.COLOR,0,v)):(E[0]=ee,E[1]=ue,E[2]=ye,E[3]=Vt,B.clearBufferiv(B.COLOR,0,E))}else Q|=B.COLOR_BUFFER_BIT}q&&(Q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(Q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&B.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),P.dispose(),ut.dispose(),j.dispose(),wt.dispose(),ct.dispose(),I.dispose(),st.dispose(),W.dispose(),ft.dispose(),zt.dispose(),J.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",Ud),Dt.removeEventListener("sessionend",Fd),Gs.stop()};function ie(C){C.preventDefault(),Oo("WebGLRenderer: Context Lost."),L=!0}function me(){Oo("WebGLRenderer: Context Restored."),L=!1;let C=lt.autoReset,q=Lt.enabled,at=Lt.autoUpdate,Q=Lt.needsUpdate,nt=Lt.type;ce(),lt.autoReset=C,Lt.enabled=q,Lt.autoUpdate=at,Lt.needsUpdate=Q,Lt.type=nt}function kt(C){re("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ie(C){let q=C.target;q.removeEventListener("dispose",Ie),mn(q)}function mn(C){vs(C),ct.remove(C)}function vs(C){let q=ct.get(C).programs;q!==void 0&&(q.forEach(function(at){J.releaseProgram(at)}),C.isShaderMaterial&&J.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,at,Q,nt,Bt){q===null&&(q=Tt);let Yt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Ft=w0(C,q,at,Q,nt);Rt.setMaterial(Q,Yt);let Vt=at.index,ee=1;if(Q.wireframe===!0){if(Vt=W.getWireframeAttribute(at),Vt===void 0)return;ee=2}let ue=at.drawRange,ye=at.attributes.position,$t=ue.start*ee,ve=(ue.start+ue.count)*ee;Bt!==null&&($t=Math.max($t,Bt.start*ee),ve=Math.min(ve,(Bt.start+Bt.count)*ee)),Vt!==null?($t=Math.max($t,0),ve=Math.min(ve,Vt.count)):ye!=null&&($t=Math.max($t,0),ve=Math.min(ve,ye.count));let Ke=ve-$t;if(Ke<0||Ke===1/0)return;ft.setup(nt,Q,Ft,at,Vt);let Oe,De=$;if(Vt!==null&&(Oe=w.get(Vt),De=dt,De.setIndex(Oe)),nt.isMesh)Q.wireframe===!0?(Rt.setLineWidth(Q.wireframeLinewidth*Ct()),De.setMode(B.LINES)):De.setMode(B.TRIANGLES);else if(nt.isLine){let Rn=Q.linewidth;Rn===void 0&&(Rn=1),Rt.setLineWidth(Rn*Ct()),nt.isLineSegments?De.setMode(B.LINES):nt.isLineLoop?De.setMode(B.LINE_LOOP):De.setMode(B.LINE_STRIP)}else nt.isPoints?De.setMode(B.POINTS):nt.isSprite&&De.setMode(B.TRIANGLES);if(nt.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))De.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let Rn=nt._multiDrawStarts,Zt=nt._multiDrawCounts,Gn=nt._multiDrawCount,we=Vt?w.get(Vt).bytesPerElement:1,Vs=ct.get(Q).currentProgram.getUniforms();for(let Cn=0;Cn<Gn;Cn++)Vs.setValue(B,"_gl_DrawID",Cn),De.render(Rn[Cn]/we,Zt[Cn])}else if(nt.isInstancedMesh)De.renderInstances($t,Ke,nt.count);else if(at.isInstancedBufferGeometry){let Rn=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Zt=Math.min(at.instanceCount,Rn);De.renderInstances($t,Ke,Zt)}else De.render($t,Ke)};function Nd(C,q,at,Q){N!==null&&C.isNodeMaterial&&N.setObject(Q,C),Mt===!0&&rt.setState(C,at,!1),C.transparent===!0&&C.side===Le&&C.forceSinglePass===!1?(C.side=bn,C.needsUpdate=!0,vo(C,q,Q),C.side=os,C.needsUpdate=!0,vo(C,q,Q),C.side=Le):vo(C,q,Q)}this.compile=function(C,q,at=null){at===null&&(at=C),N!==null&&N.renderStart(C,q,at),M=j.get(at),M.init(q),y.push(M),at.traverseVisible(function(nt){nt.isLight&&nt.layers.test(q.layers)&&(M.pushLight(nt),nt.castShadow&&M.pushShadow(nt))}),C!==at&&C.traverseVisible(function(nt){nt.isLight&&nt.layers.test(q.layers)&&(M.pushLight(nt),nt.castShadow&&M.pushShadow(nt))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),It=this.localClippingEnabled,Mt=rt.init(this.clippingPlanes,It),Mt===!0&&rt.setGlobalState(this.clippingPlanes,q),N!==null&&Lt.render(M.state.shadowsArray,at,q);let Q=new Set;return C.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Bt=nt.material;if(Bt)if(Array.isArray(Bt))for(let Yt=0;Yt<Bt.length;Yt++){let Ft=Bt[Yt];Nd(Ft,at,q,nt),Q.add(Ft)}else Nd(Bt,at,q,nt),Q.add(Bt)}),M=y.pop(),N!==null&&N.renderEnd(),Q},this.compileAsync=function(C,q,at=null){let Q=this.compile(C,q,at);return new Promise(nt=>{function Bt(){if(Q.forEach(function(Yt){let Vt=ct.get(Yt).currentProgram;(Vt===void 0||Vt.isReady())&&Q.delete(Yt)}),Q.size===0){nt(C);return}setTimeout(Bt,10)}ht.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let Sh=null;function E0(C){Sh&&Sh(C)}function Ud(){Gs.stop()}function Fd(){Gs.start()}let Gs=new kp;Gs.setAnimationLoop(E0),typeof self<"u"&&Gs.setContext(self),this.setAnimationLoop=function(C){Sh=C,Dt.setAnimationLoop(C),C===null?Gs.stop():Gs.start()},Dt.addEventListener("sessionstart",Ud),Dt.addEventListener("sessionend",Fd),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(C,q);let at=Dt.enabled===!0&&Dt.isPresenting===!0,Q=R!==null&&(tt===null||at)&&R.begin(A,tt);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(q),q=Dt.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,q,tt),M=j.get(C,y.length),M.init(q),M.state.textureUnits=wt.getTextureUnits(),y.push(M),xt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?mt.setFromArrayCamera(q):et.setFromProjectionMatrix(xt,gi,q.reversedDepth),It=this.localClippingEnabled,Mt=rt.init(this.clippingPlanes,It),b=ut.get(C,_.length),b.init(),_.push(b),this.info.render.frame++,Dt.enabled===!0&&Dt.isPresenting===!0){let Yt=A.xr.getDepthSensingMesh();Yt!==null&&bh(Yt,q,-1/0,A.sortObjects)}bh(C,q,0,A.sortObjects),b.finish(),N!==null&&N.updateLights(M.state.lightsArray),A.sortObjects===!0&&b.sort(Pt,Ut),At=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,At&&P.addToRenderList(b,C),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&rt.beginShadows();let nt=M.state.shadowsArray;if(Lt.render(nt,C,q),Mt===!0&&rt.endShadows(),(Q&&R.hasRenderPass())===!1){let Yt=b.opaque,Ft=b.transmissive;if(M.setupLights(),q.isArrayCamera){let Vt=q.cameras;if(Ft.length>0)for(let ee=0,ue=Vt.length;ee<ue;ee++){let ye=Vt[ee];Bd(Yt,Ft,C,ye)}At&&P.render(C);for(let ee=0,ue=Vt.length;ee<ue;ee++){let ye=Vt[ee];Od(b,C,ye,ye.viewport)}}else Ft.length>0&&Bd(Yt,Ft,C,q),At&&P.render(C),Od(b,C,q)}tt!==null&&H===0&&(wt.updateMultisampleRenderTarget(tt),wt.updateRenderTargetMipmap(tt)),Q&&R.end(A),C.isScene===!0&&C.onAfterRender(A,C,q),ft.resetDefaultState(),Y=-1,F=null,y.pop(),y.length>0?(M=y[y.length-1],wt.setTextureUnits(M.state.textureUnits),Mt===!0&&rt.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,N!==null&&N.renderEnd()};function bh(C,q,at,Q){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)at=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let Yt=q.isArrayCamera?mt:et;if(!C.frustumCulled||C.intersectsFrustum(Yt)){Q&&it.setFromMatrixPosition(C.matrixWorld).applyMatrix4(xt);let Ft=st.update(C),Vt=C.material;Vt.visible&&b.push(C,Ft,Vt,at,it.z,null,q)}}else if(C.isMesh||C.isLine||C.isPoints){let Yt=q.isArrayCamera?mt:et;if(!C.frustumCulled||C.intersectsFrustum(Yt)){let Ft=st.update(C),Vt=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),it.copy(C.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),it.copy(Ft.boundingSphere.center)),it.applyMatrix4(C.matrixWorld).applyMatrix4(xt)),Array.isArray(Vt)){let ee=Ft.groups;for(let ue=0,ye=ee.length;ue<ye;ue++){let $t=ee[ue],ve=Vt[$t.materialIndex];ve&&ve.visible&&b.push(C,Ft,ve,at,it.z,$t,q)}}else Vt.visible&&b.push(C,Ft,Vt,at,it.z,null,q)}}}let Bt=C.children;for(let Yt=0,Ft=Bt.length;Yt<Ft;Yt++)bh(Bt[Yt],q,at,Q)}function Od(C,q,at,Q){let{opaque:nt,transmissive:Bt,transparent:Yt}=C;M.setupLightsView(at),Mt===!0&&rt.setGlobalState(A.clippingPlanes,at),Q&&Rt.viewport(G.copy(Q)),nt.length>0&&ka(nt,q,at),Bt.length>0&&ka(Bt,q,at),Yt.length>0&&ka(Yt,q,at),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Bd(C,q,at,Q){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Q.id]===void 0){let $t=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Q.id]=new Ye(1,1,{generateMipmaps:!0,type:$t?ze:Kn,minFilter:Jn,samples:Math.max(4,Kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Bt=M.state.transmissionRenderTarget[Q.id],Yt=Q.viewport||G;Bt.setSize(Yt.z*A.transmissionResolutionScale,Yt.w*A.transmissionResolutionScale);let Ft=A.getRenderTarget(),Vt=A.getActiveCubeFace(),ee=A.getActiveMipmapLevel();A.setRenderTarget(Bt),A.getClearColor(V),Et=A.getClearAlpha(),Et<1&&A.setClearColor(16777215,.5),A.clear(),At&&P.render(at);let ue=A.toneMapping;A.toneMapping=Bi;let ye=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),M.setupLightsView(Q),Mt===!0&&rt.setGlobalState(A.clippingPlanes,Q),ka(C,at,Q),wt.updateMultisampleRenderTarget(Bt),wt.updateRenderTargetMipmap(Bt),ht.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let ve=0,Ke=q.length;ve<Ke;ve++){let Oe=q[ve],{object:De,geometry:Rn,material:Zt,group:Gn}=Oe;if(Zt.side===Le&&De.layers.test(Q.layers)){let we=Zt.side;Zt.side=bn,Zt.needsUpdate=!0,zd(De,at,Q,Rn,Zt,Gn),Zt.side=we,Zt.needsUpdate=!0,$t=!0}}$t===!0&&(wt.updateMultisampleRenderTarget(Bt),wt.updateRenderTargetMipmap(Bt))}A.setRenderTarget(Ft,Vt,ee),A.setClearColor(V,Et),ye!==void 0&&(Q.viewport=ye),A.toneMapping=ue}function ka(C,q,at){let Q=q.isScene===!0?q.overrideMaterial:null;for(let nt=0,Bt=C.length;nt<Bt;nt++){let Yt=C[nt],{object:Ft,geometry:Vt,group:ee}=Yt,ue=Yt.material;ue.allowOverride===!0&&Q!==null&&(ue=Q),Ft.layers.test(at.layers)&&zd(Ft,q,at,Vt,ue,ee)}}function zd(C,q,at,Q,nt,Bt){N!==null&&nt.isNodeMaterial&&N.setObject(C,nt),C.onBeforeRender(A,q,at,Q,nt,Bt),C.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),nt.onBeforeRender(A,q,at,Q,C,Bt),nt.transparent===!0&&nt.side===Le&&nt.forceSinglePass===!1?(nt.side=bn,nt.needsUpdate=!0,A.renderBufferDirect(at,q,Q,nt,C,Bt),nt.side=os,nt.needsUpdate=!0,A.renderBufferDirect(at,q,Q,nt,C,Bt),nt.side=Le):A.renderBufferDirect(at,q,Q,nt,C,Bt),C.onAfterRender(A,q,at,Q,nt,Bt)}function Hd(C){let q=0;for(let at of C)at.texture!==null&&q++;return q}function vo(C,q,at){q.isScene!==!0&&(q=Tt);let Q=ct.get(C),nt=M.state.lights,Bt=M.state.shadowsArray,Yt=nt.state.version,Ft=J.getParameters(C,nt.state,Bt,q,at,M.state.lightProbeGridArray),Vt=J.getProgramCacheKey(Ft),ee=Q.programs;Q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?q.environment:null,Q.fog=q.fog;let ue=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Q.envMap=I.get(C.envMap||Q.environment,ue),Q.envMapRotation=Q.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,ee===void 0&&(C.addEventListener("dispose",Ie),ee=new Map,Q.programs=ee,Q.programVariants=new Map);let ye=ee.get(Vt);if(ye!==void 0){if(Q.currentProgram===ye&&Q.lightsStateVersion===Yt)return Gd(C,Ft),ye}else Ft.uniforms=J.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,at,Ft),C.onBeforeCompile(Ft,A),ye=J.acquireProgram(Ft,Vt),ee.set(Vt,ye),Q.uniforms=Ft.uniforms;let $t=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&($t.clippingPlanes=rt.uniform),Gd(C,Ft),Q.needsLights=R0(C),Q.lightsStateVersion=Yt,Q.needsLights&&($t.ambientLightColor.value=nt.state.ambient,$t.lightProbe.value=nt.state.probe,$t.sunLights.value=nt.state.sun,$t.sunLightShadows.value=nt.state.sunShadow,$t.directionalLights.value=nt.state.directional,$t.directionalLightShadows.value=nt.state.directionalShadow,$t.spotLights.value=nt.state.spot,$t.spotLightShadows.value=nt.state.spotShadow,$t.rectAreaLights.value=nt.state.rectArea,$t.ltc_1.value=nt.state.rectAreaLTC1,$t.ltc_2.value=nt.state.rectAreaLTC2,$t.pointLights.value=nt.state.point,$t.pointLightShadows.value=nt.state.pointShadow,$t.hemisphereLights.value=nt.state.hemi,$t.sunShadowMatrix.value=nt.state.sunShadowMatrix,$t.sunShadowCascade.value=nt.state.sunShadowCascade,$t.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,$t.spotLightMatrix.value=nt.state.spotLightMatrix,$t.spotLightMap.value=nt.state.spotLightMap,$t.pointShadowMatrix.value=nt.state.pointShadowMatrix),Q.numLightProbeGrids=Hd(M.state.lightProbeGridArray),Q.currentProgram=ye,Q.uniformsList=null,ye}function T0(C,q,at,Q,nt){let Bt=ct.get(C),Yt=Bt.currentProgram.id+","+Q+","+nt,Ft=Bt.programVariants.get(Yt);return Ft===void 0?(Ft=vo(C,q,at),Bt.programVariants.set(Yt,Ft)):(Bt.currentProgram=Ft,Bt.uniformsList=null,Bt.outputColorSpace=Q,Bt.toneMapping=nt),Ft}function kd(C){if(C.uniformsList===null){let q=C.currentProgram.getUniforms();C.uniformsList=co.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function Gd(C,q){let at=ct.get(C);at.outputColorSpace=q.outputColorSpace,at.batching=q.batching,at.batchingColor=q.batchingColor,at.instancing=q.instancing,at.instancingColor=q.instancingColor,at.instancingMorph=q.instancingMorph,at.skinning=q.skinning,at.morphTargets=q.morphTargets,at.morphNormals=q.morphNormals,at.morphColors=q.morphColors,at.morphTargetsCount=q.morphTargetsCount,at.numClippingPlanes=q.numClippingPlanes,at.numIntersection=q.numClipIntersection,at.vertexAlphas=q.vertexAlphas,at.vertexTangents=q.vertexTangents,at.toneMapping=q.toneMapping}function w0(C,q,at,Q,nt){q.isScene!==!0&&(q=Tt),wt.resetTextureUnits();let Bt=q.fog,Yt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?q.environment:null,Ft=tt===null?A.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Me.workingColorSpace,Vt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,ee=I.get(Q.envMap||Yt,Vt),ue=Q.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,ye=!!at.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),$t=!!at.morphAttributes.position,ve=!!at.morphAttributes.normal,Ke=!!at.morphAttributes.color,Oe=Bi;Q.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Oe=A.toneMapping);let De=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Rn=De!==void 0?De.length:0,Zt=ct.get(Q),Gn=M.state.lights;if(Mt===!0&&(It===!0||C!==F)){let Ge=C===F&&Q.id===Y;rt.setState(Q,C,Ge)}let we=!1,Vs=!1;Q.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==Gn.state.version||nt.isBatchedMesh&&Zt.batching===!1||!nt.isBatchedMesh&&Zt.batching===!0||nt.isBatchedMesh&&Zt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Zt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Zt.instancing===!1||!nt.isInstancedMesh&&Zt.instancing===!0||nt.isSkinnedMesh&&Zt.skinning===!1||!nt.isSkinnedMesh&&Zt.skinning===!0||nt.isInstancedMesh&&Zt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Zt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Zt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Zt.instancingMorph===!1&&nt.morphTexture!==null||Zt.envMap!==ee||Q.fog===!0&&Zt.fog!==Bt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==rt.numPlanes||Zt.numIntersection!==rt.numIntersection)||Zt.vertexAlphas!==ue||Zt.vertexTangents!==ye||Zt.morphTargets!==$t||Zt.morphNormals!==ve||Zt.morphColors!==Ke||Zt.morphTargetsCount!==Rn||Zt.numLightProbeGrids!==Hd(M.state.lightProbeGridArray)?we=!0:(Zt.outputColorSpace!==Ft||Zt.toneMapping!==Oe)&&(Vs=!0):(we=!0,Zt.__version=Q.version);let Cn=Zt.currentProgram;(we===!0||Vs===!0)&&(Cn=Vs===!0?T0(Q,q,nt,Ft,Oe):vo(Q,q,nt),N&&Q.isNodeMaterial&&N.onUpdateProgram(Q,Cn,Zt));let Ga=!1,Ms=!1,Ws=!1,Ee=Cn.getUniforms(),Mn=Zt.uniforms;if(Rt.useProgram(Cn.program)&&(Ga=!0,Ms=!0,Ws=!0),Q.id!==Y&&(Y=Q.id,Ms=!0),Ga||F!==C){Rt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ee.setValue(B,"projectionMatrix",C.projectionMatrix),Ee.setValue(B,"viewMatrix",C.matrixWorldInverse);let gn=Ee.map.cameraPosition;gn!==void 0&&gn.setValue(B,te.setFromMatrixPosition(C.matrixWorld)),Kt.logarithmicDepthBuffer&&Ee.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ee.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),F!==C&&(F=C,Ms=!0,Ws=!0)}if(Zt.needsLights&&(Gn.state.sunShadowMap.length>0&&Ee.setValue(B,"sunShadowMap",Gn.state.sunShadowMap,wt),Gn.state.directionalShadowMap.length>0&&Ee.setValue(B,"directionalShadowMap",Gn.state.directionalShadowMap,wt),Gn.state.spotShadowMap.length>0&&Ee.setValue(B,"spotShadowMap",Gn.state.spotShadowMap,wt),Gn.state.pointShadowMap.length>0&&Ee.setValue(B,"pointShadowMap",Gn.state.pointShadowMap,wt)),nt.isSkinnedMesh){Ee.setOptional(B,nt,"bindMatrix"),Ee.setOptional(B,nt,"bindMatrixInverse");let Ge=nt.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Ee.setValue(B,"boneTexture",Ge.boneTexture,wt))}nt.isBatchedMesh&&(Ee.setOptional(B,nt,"batchingTexture"),Ee.setValue(B,"batchingTexture",nt._matricesTexture,wt),Ee.setOptional(B,nt,"batchingIdTexture"),Ee.setValue(B,"batchingIdTexture",nt._indirectTexture,wt),Ee.setOptional(B,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Ee.setValue(B,"batchingColorTexture",nt._colorsTexture,wt));let bi=at.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&X.update(nt,at,Cn),(Ms||Zt.receiveShadow!==nt.receiveShadow)&&(Zt.receiveShadow=nt.receiveShadow,Ee.setValue(B,"receiveShadow",nt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&q.environment!==null&&(Mn.envMapIntensity.value=q.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=G1()),Ms){if(Ee.setValue(B,"toneMappingExposure",A.toneMappingExposure),Zt.needsLights&&A0(Mn,Ws),Bt&&Q.fog===!0&&St.refreshFogUniforms(Mn,Bt),St.refreshMaterialUniforms(Mn,Q,ot,_t,M.state.transmissionRenderTarget[C.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let Ge=x,gn=0;for(let Xi of M.state.lightProbeGridArray)Xi.texture!==null&&(Ge.textures[gn]=Xi.texture,Ge.min[gn]=Xi.boundingBox.min,Ge.max[gn]=Xi.boundingBox.max,Ge.resolution[gn]=Xi.resolution,gn++);for(let Xi in Ge)Ge[Xi].length=gn;Mn.probesSH.value=Ge.textures,Mn.probesMin.value=Ge.min,Mn.probesMax.value=Ge.max,Mn.probesResolution.value=Ge.resolution}co.upload(B,kd(Zt),Mn,wt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(co.upload(B,kd(Zt),Mn,wt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ee.setValue(B,"center",nt.center),Ee.setValue(B,"modelViewMatrix",nt.modelViewMatrix),Ee.setValue(B,"normalMatrix",nt.normalMatrix),Ee.setValue(B,"modelMatrix",nt.matrixWorld),Q.uniformsGroups!==void 0){let Ge=Q.uniformsGroups;for(let gn=0,Xi=Ge.length;gn<Xi;gn++){let Wd=Ge[gn];zt.update(Wd,Cn),zt.bind(Wd,Cn)}}return Cn}function A0(C,q){C.ambientLightColor.needsUpdate=q,C.lightProbe.needsUpdate=q,C.sunLights.needsUpdate=q,C.sunLightShadows.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function R0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(C,q,at){let Q=ct.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ct.get(C.texture).__webglTexture=q,ct.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:at,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,q){let at=ct.get(C);at.__webglFramebuffer=q,at.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(C,q=0,at=0){tt=C,z=q,H=at;let Q=null,nt=!1,Bt=!1;if(C){let Ft=ct.get(C);if(Ft.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(B.FRAMEBUFFER,Ft.__webglFramebuffer),G.copy(C.viewport),Z.copy(C.scissor),gt=C.scissorTest,Rt.viewport(G),Rt.scissor(Z),Rt.setScissorTest(gt),Y=-1;return}else if(Ft.__webglFramebuffer===void 0)wt.setupRenderTarget(C);else if(Ft.__hasExternalTextures)wt.rebindTextures(C,ct.get(C.texture).__webglTexture,ct.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ue=C.depthTexture;if(Ft.__boundDepthTexture!==ue){if(ue!==null&&ct.has(ue)&&(C.width!==ue.image.width||C.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");wt.setupDepthRenderbuffer(C)}}let Vt=C.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Bt=!0);let ee=ct.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ee[q])?Q=ee[q][at]:Q=ee[q],nt=!0):C.samples>0&&wt.useMultisampledRTT(C)===!1?Q=ct.get(C).__webglMultisampledFramebuffer:Array.isArray(ee)?Q=ee[at]:Q=ee,G.copy(C.viewport),Z.copy(C.scissor),gt=C.scissorTest}else G.copy(Nt).multiplyScalar(ot).floor(),Z.copy(Ht).multiplyScalar(ot).floor(),gt=Wt;if(at!==0&&(Q=O),Rt.bindFramebuffer(B.FRAMEBUFFER,Q)&&Rt.drawBuffers(C,Q),Rt.viewport(G),Rt.scissor(Z),Rt.setScissorTest(gt),nt){let Ft=ct.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ft.__webglTexture,at)}else if(Bt){let Ft=q;for(let Vt=0;Vt<C.textures.length;Vt++){let ee=ct.get(C.textures[Vt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Vt,ee.__webglTexture,at,Ft)}}else if(C!==null&&at!==0){let Ft=ct.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ft.__webglTexture,at)}Y=-1};function Vd(C){let q=ct.get(C);return(q.__readFormat!==C.format||q.__readType!==C.type)&&(q.__readFormat=C.format,q.__readType=C.type,q.__formatReadable=Kt.textureFormatReadable(C.format),q.__typeReadable=Kt.textureTypeReadable(C.type)),q}this.readRenderTargetPixels=function(C,q,at,Q,nt,Bt,Yt,Ft=0){if(!(C&&C.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=ct.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Yt!==void 0&&(Vt=Vt[Yt],Array.isArray(Vt)&&(Vt=Vt[0])),Vt){Rt.bindFramebuffer(B.FRAMEBUFFER,Vt);try{let ee=C.textures[Ft],ue=ee.format,ye=ee.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ft);let $t=Vd(ee);if($t.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-Q&&at>=0&&at<=C.height-nt&&B.readPixels(q,at,Q,nt,bt.convert(ue),bt.convert(ye),Bt)}finally{let ee=tt!==null?ct.get(tt).__webglFramebuffer:null;Rt.bindFramebuffer(B.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(C,q,at,Q,nt,Bt,Yt,Ft=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=ct.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Yt!==void 0&&(Vt=Vt[Yt],Array.isArray(Vt)&&(Vt=Vt[0])),Vt)if(q>=0&&q<=C.width-Q&&at>=0&&at<=C.height-nt){Rt.bindFramebuffer(B.FRAMEBUFFER,Vt);let ee=C.textures[Ft],ue=ee.format,ye=ee.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ft);let $t=Vd(ee);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ve),B.bufferData(B.PIXEL_PACK_BUFFER,Bt.byteLength,B.STREAM_READ),B.readPixels(q,at,Q,nt,bt.convert(ue),bt.convert(ye),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ke=tt!==null?ct.get(tt).__webglFramebuffer:null;Rt.bindFramebuffer(B.FRAMEBUFFER,Ke);let Oe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await hp(B,Oe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ve),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Bt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ve),B.deleteSync(Oe),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,q=null,at=0){let Q=Math.pow(2,-at),nt=Math.floor(C.image.width*Q),Bt=Math.floor(C.image.height*Q),Yt=q!==null?q.x:0,Ft=q!==null?q.y:0;wt.setTexture2D(C,0),B.copyTexSubImage2D(B.TEXTURE_2D,at,0,0,Yt,Ft,nt,Bt),Rt.unbindTexture()},this.copyTextureToTexture=function(C,q,at=null,Q=null,nt=0,Bt=0){let Yt,Ft,Vt,ee,ue,ye,$t,ve,Ke,Oe=C.isCompressedTexture?C.mipmaps[Bt]:C.image;if(at!==null)Yt=at.max.x-at.min.x,Ft=at.max.y-at.min.y,Vt=at.isBox3?at.max.z-at.min.z:1,ee=at.min.x,ue=at.min.y,ye=at.isBox3?at.min.z:0;else{let Ee=Math.pow(2,-nt);Yt=Math.floor(Oe.width*Ee),Ft=Math.floor(Oe.height*Ee),C.isDataArrayTexture?Vt=Oe.depth:C.isData3DTexture?Vt=Math.floor(Oe.depth*Ee):Vt=1,ee=0,ue=0,ye=0}Q!==null?($t=Q.x,ve=Q.y,Ke=Q.z):($t=0,ve=0,Ke=0);let De=bt.convert(q.format),Rn=bt.convert(q.type),Zt;q.isData3DTexture?(wt.setTexture3D(q,0),Zt=B.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(wt.setTexture2DArray(q,0),Zt=B.TEXTURE_2D_ARRAY):(wt.setTexture2D(q,0),Zt=B.TEXTURE_2D),Rt.activeTexture(B.TEXTURE0),Rt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,q.flipY),Rt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Rt.pixelStorei(B.UNPACK_ALIGNMENT,q.unpackAlignment);let Gn=Rt.getParameter(B.UNPACK_ROW_LENGTH),we=Rt.getParameter(B.UNPACK_IMAGE_HEIGHT),Vs=Rt.getParameter(B.UNPACK_SKIP_PIXELS),Cn=Rt.getParameter(B.UNPACK_SKIP_ROWS),Ga=Rt.getParameter(B.UNPACK_SKIP_IMAGES);Rt.pixelStorei(B.UNPACK_ROW_LENGTH,Oe.width),Rt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Oe.height),Rt.pixelStorei(B.UNPACK_SKIP_PIXELS,ee),Rt.pixelStorei(B.UNPACK_SKIP_ROWS,ue),Rt.pixelStorei(B.UNPACK_SKIP_IMAGES,ye);let Ms=C.isDataArrayTexture||C.isData3DTexture,Ws=q.isDataArrayTexture||q.isData3DTexture;if(C.isDepthTexture){let Ee=ct.get(C),Mn=ct.get(q),bi=ct.get(Ee.__renderTarget),Ge=ct.get(Mn.__renderTarget);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,bi.__webglFramebuffer),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let gn=0;gn<Vt;gn++)Ms&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ct.get(C).__webglTexture,nt,ye+gn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ct.get(q).__webglTexture,Bt,Ke+gn)),B.blitFramebuffer(ee,ue,ee+Yt,ue+Ft,$t,ve,$t+Yt,ve+Ft,B.DEPTH_BUFFER_BIT,B.NEAREST);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(nt!==0||C.isRenderTargetTexture||ct.has(C)){let Ee=ct.get(C),Mn=ct.get(q);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,D),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let bi=0;bi<Vt;bi++)Ms?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ee.__webglTexture,nt,ye+bi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ee.__webglTexture,nt),Ws?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Mn.__webglTexture,Bt,Ke+bi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Mn.__webglTexture,Bt),nt!==0?B.blitFramebuffer(ee,ue,ee+Yt,ue+Ft,$t,ve,$t+Yt,ve+Ft,B.COLOR_BUFFER_BIT,B.NEAREST):Ws?B.copyTexSubImage3D(Zt,Bt,$t,ve,Ke+bi,ee,ue,Yt,Ft):B.copyTexSubImage2D(Zt,Bt,$t,ve,ee,ue,Yt,Ft);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ws?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(Zt,Bt,$t,ve,Ke,Yt,Ft,Vt,De,Rn,Oe.data):q.isCompressedArrayTexture?B.compressedTexSubImage3D(Zt,Bt,$t,ve,Ke,Yt,Ft,Vt,De,Oe.data):B.texSubImage3D(Zt,Bt,$t,ve,Ke,Yt,Ft,Vt,De,Rn,Oe):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Bt,$t,ve,Yt,Ft,De,Rn,Oe.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Bt,$t,ve,Oe.width,Oe.height,De,Oe.data):B.texSubImage2D(B.TEXTURE_2D,Bt,$t,ve,Yt,Ft,De,Rn,Oe);Rt.pixelStorei(B.UNPACK_ROW_LENGTH,Gn),Rt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,we),Rt.pixelStorei(B.UNPACK_SKIP_PIXELS,Vs),Rt.pixelStorei(B.UNPACK_SKIP_ROWS,Cn),Rt.pixelStorei(B.UNPACK_SKIP_IMAGES,Ga),Bt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&B.generateMipmap(Zt),Rt.unbindTexture()},this.initRenderTarget=function(C){ct.get(C).__webglFramebuffer===void 0&&wt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?wt.setTextureCube(C,0):C.isData3DTexture?wt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?wt.setTexture2DArray(C,0):wt.setTexture2D(C,0),Rt.unbindTexture()},this.resetState=function(){z=0,H=0,tt=null,Rt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var jp={type:"change"},sd={type:"start"},tm={type:"end"},th=new Qs,Qp=new Sn,V1=Math.cos(70*Yc.DEG2RAD),hn=new U,Qn=2*Math.PI,Ae={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},id=1e-6,eh=class extends fa{constructor(t,e=null){super(t,e),this.state=Ae.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ns.ROTATE,MIDDLE:Ns.DOLLY,RIGHT:Ns.PAN},this.touches={ONE:Us.ROTATE,TWO:Us.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Wn,this._lastTargetPosition=new U,this._quat=new Wn().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new no,this._sphericalDelta=new no,this._scale=1,this._panOffset=new U,this._rotateStart=new pt,this._rotateEnd=new pt,this._rotateDelta=new pt,this._panStart=new pt,this._panEnd=new pt,this._panDelta=new pt,this._dollyStart=new pt,this._dollyEnd=new pt,this._dollyDelta=new pt,this._dollyDirection=new U,this._mouse=new pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=X1.bind(this),this._onPointerDown=W1.bind(this),this._onPointerUp=q1.bind(this),this._onContextMenu=Q1.bind(this),this._onMouseWheel=Z1.bind(this),this._onKeyDown=J1.bind(this),this._onTouchStart=K1.bind(this),this._onTouchMove=j1.bind(this),this._onMouseDown=Y1.bind(this),this._onMouseMove=$1.bind(this),this._interceptControlDown=tM.bind(this),this._interceptControlUp=eM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ae.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(jp),this.update(),this.state=Ae.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;hn.copy(e).sub(this.target),hn.applyQuaternion(this._quat),this._spherical.setFromVector3(hn),this.autoRotate&&this.state===Ae.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Qn:n>Math.PI&&(n-=Qn),s<-Math.PI?s+=Qn:s>Math.PI&&(s-=Qn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(hn.setFromSpherical(this._spherical),hn.applyQuaternion(this._quatInverse),e.copy(this.target).add(hn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=hn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=hn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(th.origin.copy(this.object.position),th.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(th.direction))<V1?this.object.lookAt(this.target):(Qp.setFromNormalAndCoplanarPoint(this.object.up,this.target),th.intersectPlane(Qp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>id||8*(1-this._lastQuaternion.dot(this.object.quaternion))>id||this._lastTargetPosition.distanceToSquared(this.target)>id?(this.dispatchEvent(jp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Qn/60*this.autoRotateSpeed*t:Qn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){hn.setFromMatrixColumn(e,0),hn.multiplyScalar(-t),this._panOffset.add(hn)}_panUp(t,e){this.screenSpacePanning===!0?hn.setFromMatrixColumn(e,1):(hn.setFromMatrixColumn(e,0),hn.crossVectors(this.object.up,hn)),hn.multiplyScalar(t),this._panOffset.add(hn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;hn.copy(s).sub(this.target);let r=hn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function W1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function X1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function q1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(tm),this.state=Ae.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Y1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ns.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ae.DOLLY;break;case Ns.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ae.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ae.ROTATE}break;case Ns.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ae.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ae.PAN}break;default:this.state=Ae.NONE}this.state!==Ae.NONE&&this.dispatchEvent(sd)}function $1(i){switch(this.state){case Ae.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ae.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ae.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Z1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ae.NONE||(i.preventDefault(),this.dispatchEvent(sd),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(tm))}function J1(i){this.enabled!==!1&&this._handleKeyDown(i)}function K1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Us.ROTATE:if(this.enableRotate===!1){this.state=Ae.NONE;break}this._handleTouchStartRotate(i),this.state=Ae.TOUCH_ROTATE;break;case Us.PAN:if(this.enablePan===!1){this.state=Ae.NONE;break}this._handleTouchStartPan(i),this.state=Ae.TOUCH_PAN;break;default:this.state=Ae.NONE}break;case 2:switch(this.touches.TWO){case Us.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ae.TOUCH_DOLLY_PAN;break;case Us.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ae.TOUCH_DOLLY_ROTATE;break;default:this.state=Ae.NONE}break;default:this.state=Ae.NONE}this.state!==Ae.NONE&&this.dispatchEvent(sd)}function j1(i){switch(this._trackPointer(i),this.state){case Ae.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ae.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ae.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ae.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ae.NONE}}function Q1(i){this.enabled!==!1&&i.preventDefault()}function tM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function eM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var oe={W:450,D:450,H:500,wall:18,lip:{z:225,y:170},fasciaLow:{z:120,y:450},fasciaTop:{z:100,y:500},glassTilt:12,glassTop:{z:112,y:450},road:{back:{z:-195,y:90},frontY:120,beltW:72,median:8,gap:14,scale:87},backdropH:60,lens:{d:65,gap:14}},hi={x:191,up:.3,depth:10,w:19},ke={h:900,depth:650,frontZ:265},Ra=65,ki={W:2400,D:850,H:2150},On={h150:{eye:1390,z:525},h170:{eye:1590,z:525},h185:{eye:1730,z:525},chair:{eye:1200,z:700}},Os=i=>({z:i.z,y:i.eye-ke.h}),hs=200,hr=(i,t)=>({...i,eye:i.eye-t}),He=(i,t,e)=>({z:i.z+(t.z-i.z)*e,y:i.y+(t.y-i.y)*e});function Ze(i=oe){let t=Math.tan(i.glassTilt*Math.PI/180),e=r=>({z:i.glassTop.z-(i.glassTop.y-r)*t,y:r}),n={top:i.glassTop,bottom:e(i.road.frontY-12)},s={z:e(i.road.frontY).z-i.road.gap,y:i.road.frontY};return{glass:n,roadBack:i.road.back,roadFront:s,roadLen:Math.hypot(s.z-i.road.back.z,s.y-i.road.back.y)}}function nh(i,t,e,n){let s={z:t.z-i.z,y:t.y-i.y},r={z:n.z-e.z,y:n.y-e.y},o=s.z*r.y-s.y*r.z;if(Math.abs(o)<1e-9)return null;let a=((e.z-i.z)*r.y-(e.y-i.y)*r.z)/o,l=((e.z-i.z)*s.y-(e.y-i.y)*s.z)/o;return a>1e-6&&a<1-1e-6&&l>=0&&l<=1?a:null}function fo(i,t,e=oe){let n=Os(i),{glass:s}=Ze(e),o=[[{z:225,y:0},e.lip],[e.fasciaLow,e.fasciaTop],[e.fasciaTop,{z:-225,y:e.H}]].every(([E,x])=>nh(n,t,E,x)===null),a=nh(n,t,s.bottom,s.top);if(a===null)return{visible:!1,p:t,g:null,dark:!1,end:null};let l=He(n,t,a),c={z:s.top.z-s.bottom.z,y:s.top.y-s.bottom.y},h=Math.hypot(c.z,c.y),u={z:c.y/h,y:-c.z/h},d={z:t.z-n.z,y:t.y-n.y},f=2*(d.z*u.z+d.y*u.y),g={z:d.z-f*u.z,y:d.y-f*u.y},S=Math.hypot(g.z,g.y),m={z:l.z+g.z/S*3e3,y:l.y+g.y/S*3e3},p=[nh(l,m,{z:-225,y:60},{z:225,y:60}),nh(l,m,{z:225,y:0},e.lip)].filter(E=>E!==null),v=p.length>0;return{visible:o,p:t,g:l,dark:v,end:v?He(l,m,Math.min(...p)):He(l,m,.2)}}function em(i,t=oe,e=120){let{roadBack:n,roadFront:s}=Ze(t),r={z:n.z,y:n.y+t.backdropH},o=0,a=0,l=0,c=0;for(let h=0;h<=e;h++){let u=fo(i,He(n,s,h/e),t),d=fo(i,He(n,r,h/e),t);u.visible&&o++,d.visible&&a++;for(let f of[u,d])f.visible&&(l++,f.dark&&c++)}return{road:o/(e+1),back:a/(e+1),dark:l?c/l:0}}var Tn={offset:19,rod:3,rail:3,hang:42,travel:[22,285]};function rd(i=oe){let t=i.lip,e=i.fasciaLow,n=Math.hypot(e.z-t.z,e.y-t.y),s={z:(e.z-t.z)/n,y:(e.y-t.y)/n},r={z:t.z-s.y*Tn.offset,y:t.y+s.z*Tn.offset};return{u:s,at:o=>({z:r.z+s.z*o,y:r.y+s.y*o})}}function ih(i,t=oe){let e=Os(i),{roadBack:n,roadFront:s}=Ze(t),r=He(n,s,.68),o={z:r.z,y:r.y+8},a=Math.atan2(e.y-o.y,e.z-o.z),l={z:-Math.sin(a),y:Math.cos(a)},c=rd(t),h=c.at(0),u=(Tn.hang-(h.z-e.z)*l.z-(h.y-e.y)*l.y)/(c.u.z*l.z+c.u.y*l.y),d=Math.min(Tn.travel[1],Math.max(Tn.travel[0],u)),f=c.at(d),g={z:f.z-l.z*Tn.hang,y:f.y-l.y*Tn.hang};return{...g,angle:a,rail:f,s:d,ratio:(e.z-g.z)/(e.z-o.z)}}function sh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Se;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=nm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let S=0;S<o[h].length;++S)f.push(o[h][S][d]);let g=nm(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function nm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new tn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let S=h.getComponent(d,g);a.setComponent(d+u,g,S)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function im(i,t=Math.PI/3){let e=i.index?i.toNonIndexed():i,n=e.attributes.position,s=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(s*3);for(let x=0;x<s;x++)r[3*x+0]=n.getX(x),r[3*x+1]=n.getY(x),r[3*x+2]=n.getZ(x)}let o=Math.cos(t),a=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let x=0;x<l;x++){let b=9*x,M=r[b+0],_=r[b+1],y=r[b+2],R=r[b+3],A=r[b+4],L=r[b+5],N=r[b+6],O=r[b+7],D=r[b+8],k=N-R,z=O-A,H=D-L,tt=M-R,Y=_-A,F=y-L,G=z*F-H*Y,Z=H*tt-k*F,gt=k*Y-z*tt,V=1/(Math.sqrt(G*G+Z*Z+gt*gt)||1);c[3*x+0]=G*V,c[3*x+1]=Z*V,c[3*x+2]=gt*V}let h=new Int32Array(s),u=new Float64Array(s*3),d=1;for(;d<s*2;)d<<=1;let f=d-1,g=new Int32Array(d),S=0;for(let x=0;x<s;x++){let b=3*x,M=Math.trunc(r[b+0]*a),_=Math.trunc(r[b+1]*a),y=Math.trunc(r[b+2]*a),R=(Math.imul(M,73856093)^Math.imul(_,19349663)^Math.imul(y,83492791))&f;for(;;){let A=g[R];if(A===0){let N=3*S;u[N+0]=M,u[N+1]=_,u[N+2]=y,g[R]=S+1,h[x]=S++;break}let L=3*(A-1);if(u[L+0]===M&&u[L+1]===_&&u[L+2]===y){h[x]=A-1;break}R=R+1&f}}let m=new Int32Array(S+1);for(let x=0;x<s;x++)m[h[x]+1]++;for(let x=0;x<S;x++)m[x+1]+=m[x];let p=new Int32Array(s),v=m.slice(0,S);for(let x=0;x<l;x++){let b=3*x;p[v[h[b+0]]++]=x,p[v[h[b+1]]++]=x,p[v[h[b+2]]++]=x}let E=new Float32Array(s*3);for(let x=0;x<l;x++){let b=3*x,M=c[b+0],_=c[b+1],y=c[b+2];for(let R=0;R<3;R++){let A=b+R,L=h[A],N=0,O=0,D=0;for(let z=m[L],H=m[L+1];z<H;z++){let tt=3*p[z],Y=c[tt+0],F=c[tt+1],G=c[tt+2];M*Y+_*F+y*G>o&&(N+=Y,O+=F,D+=G)}let k=1/(Math.sqrt(N*N+O*O+D*D)||1);E[3*A+0]=N*k,E[3*A+1]=O*k,E[3*A+2]=D*k}}return e.setAttribute("normal",new tn(E,3,!1)),e}var rh=class extends la{constructor(t){super(t),this.type=ze}parse(t){let o=function(y,R){switch(y){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(R||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(R||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(R||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(R||""))}},u=function(y,R,A){R=R||1024;let N=y.pos,O=-1,D=0,k="",z=String.fromCharCode.apply(null,new Uint16Array(y.subarray(N,N+128)));for(;0>(O=z.indexOf(`
`))&&D<R&&N<y.byteLength;)k+=z,D+=z.length,N+=128,z=String.fromCharCode.apply(null,new Uint16Array(y.subarray(N,N+128)));return-1<O?(A!==!1&&(y.pos+=D+O+1),k+z.slice(0,O)):!1},d=function(y){let R=/^#\?(\S+)/,A=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,N=/^\s*FORMAT=(\S+)\s*$/,O=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,D={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},k,z;for((y.pos>=y.byteLength||!(k=u(y)))&&o(1,"no header found"),(z=k.match(R))||o(3,"bad initial token"),D.valid|=1,D.programtype=z[1],D.string+=k+`
`;k=u(y),k!==!1;){if(D.string+=k+`
`,k.charAt(0)==="#"){D.comments+=k+`
`;continue}if((z=k.match(A))&&(D.gamma=parseFloat(z[1])),(z=k.match(L))&&(D.exposure=parseFloat(z[1])),(z=k.match(N))&&(D.valid|=2,D.format=z[1]),(z=k.match(O))&&(D.valid|=4,D.height=parseInt(z[1],10),D.width=parseInt(z[2],10)),D.valid&2&&D.valid&4)break}return D.valid&2||o(3,"missing format specifier"),D.valid&4||o(3,"missing image size specifier"),D},f=function(y,R,A){let L=R;if(L<8||L>32767||y[0]!==2||y[1]!==2||y[2]&128)return new Uint8Array(y);L!==(y[2]<<8|y[3])&&o(3,"wrong scanline width");let N=new Uint8Array(4*R*A);N.length||o(4,"unable to allocate buffer space");let O=0,D=0,k=4*L,z=new Uint8Array(4),H=new Uint8Array(k),tt=A;for(;tt>0&&D<y.byteLength;){D+4>y.byteLength&&o(1),z[0]=y[D++],z[1]=y[D++],z[2]=y[D++],z[3]=y[D++],(z[0]!=2||z[1]!=2||(z[2]<<8|z[3])!=L)&&o(3,"bad rgbe scanline format");let Y=0,F;for(;Y<k&&D<y.byteLength;){F=y[D++];let Z=F>128;if(Z&&(F-=128),(F===0||Y+F>k)&&o(3,"bad scanline data"),Z){let gt=y[D++];for(let V=0;V<F;V++)H[Y++]=gt}else H.set(y.subarray(D,D+F),Y),Y+=F,D+=F}let G=L;for(let Z=0;Z<G;Z++){let gt=0;N[O]=H[Z+gt],gt+=L,N[O+1]=H[Z+gt],gt+=L,N[O+2]=H[Z+gt],gt+=L,N[O+3]=H[Z+gt],O+=4}tt--}return N},g=function(y,R,A,L){let N=y[R+3],O=Math.pow(2,N-128)/255;A[L+0]=y[R+0]*O,A[L+1]=y[R+1]*O,A[L+2]=y[R+2]*O,A[L+3]=1},S=function(y,R,A,L){let N=y[R+3],O=Math.pow(2,N-128)/255;A[L+0]=Ri.toHalfFloat(Math.min(y[R+0]*O,65504)),A[L+1]=Ri.toHalfFloat(Math.min(y[R+1]*O,65504)),A[L+2]=Ri.toHalfFloat(Math.min(y[R+2]*O,65504)),A[L+3]=Ri.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;let p=d(m),v=p.width,E=p.height,x=f(m.subarray(m.pos),v,E),b,M,_;switch(this.type){case qn:_=x.length/4;let y=new Float32Array(_*4);for(let A=0;A<_;A++)g(x,A*4,y,A*4);b=y,M=qn;break;case ze:_=x.length/4;let R=new Uint16Array(_*4);for(let A=0;A<_;A++)S(x,A*4,R,A*4);b=R,M=ze;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:v,height:E,data:b,header:p.string,gamma:p.gamma,exposure:p.exposure,type:M,colorSpace:Ks,minFilter:We,magFilter:We,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}};var oh=class extends As{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new on;t.deleteAttribute("uv");let e=new ge({side:bn}),n=new ge,s=new rs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new qt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new tr(t,n,6),a=new $e;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new qt(t,po(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new qt(t,po(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new qt(t,po(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new qt(t,po(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new qt(t,po(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new qt(t,po(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function po(i){return new ra({color:0,emissive:16777215,emissiveIntensity:i})}function Yn(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ne(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Xo(n);return s.colorSpace=rn,s.anisotropy=8,s}var ur=(i,t=1,e=1)=>(i.wrapS=i.wrapT=ts,i.repeat.set(t,e),i);function sm(){let i=Yn(91),t=Ne(512,512,(e,n,s)=>{e.fillStyle="#b4b4b4",e.fillRect(0,0,n,s);for(let r=0;r<3800;r++){let o=120+i()*135|0,a=i()*s,l=i()*n,c=60+i()*380;e.fillStyle=`rgba(${o},${o},${o},.22)`,e.fillRect(l,a,c,.6+i()),e.fillRect(l-n,a,c,.6+i())}});return t.colorSpace=jn,ur(t,7,7)}function rm(i,t){let e=Yn(21+i);return ur(Ne(512,512,(n,s,r)=>{n.fillStyle="#3c3d40",n.fillRect(0,0,s,r),t&&(n.globalCompositeOperation="lighter",n.drawImage(t,0,0,s,r),n.drawImage(t,0,0,s,r),n.globalCompositeOperation="source-over");for(let a=0;a<2600;a++){let l=60+e()*90|0;n.fillStyle=`rgba(${l},${l},${l+3},.28)`,n.fillRect(e()*s,e()*r,1.4,1.4)}for(let a of[.17,.35,.65,.83]){let l=n.createLinearGradient(a*s-34,0,a*s+34,0);l.addColorStop(0,"rgba(12,12,14,0)"),l.addColorStop(.5,"rgba(12,12,14,.34)"),l.addColorStop(1,"rgba(12,12,14,0)"),n.fillStyle=l,n.fillRect(a*s-34,0,68,r)}let o=(a,l,c,h)=>{n.fillStyle=h,n.globalAlpha=.9,n.fillRect(a,0,l,c),n.globalAlpha=1;for(let u=0;u<l*c/34;u++)n.fillStyle=`rgba(52,53,56,${.25+e()*.5})`,n.fillRect(a+e()*l-1,e()*c,1+e()*3,1+e()*3)};o(s/2-7,14,r*.48,"#e6e3d8"),o(i<0?s-26:14,11,r,"#dca62c"),o(i<0?14:s-26,11,r,"#e6e3d8")}),1,8)}function om(){let i=Ne(64,16,t=>{t.fillStyle="#d9a520",t.fillRect(0,0,32,16),t.fillStyle="#1b1b1b",t.fillRect(32,0,32,16)});return i.wrapS=ts,i.repeat.set(12,1),i}function od(i){let t=Yn(33);return Ne(1024,512,(e,n,s)=>{if(i){e.fillStyle="#000",e.fillRect(0,0,n,s);let o=e.createLinearGradient(0,s*.4,0,s);o.addColorStop(0,"rgba(90,60,30,0)"),o.addColorStop(1,"rgba(120,78,38,.5)"),e.fillStyle=o,e.fillRect(0,0,n,s)}else{let o=e.createLinearGradient(0,0,0,s);o.addColorStop(0,"#020305"),o.addColorStop(1,"#0c121c"),e.fillStyle=o,e.fillRect(0,0,n,s)}let r=0;for(;r<n;){let o=34+t()*60,a=Math.abs(r+o/2-n/2)<120,l=(a?40:90)+t()*(a?60:200);e.fillStyle=i?"#040506":"#05080d",e.fillRect(r,s-l,o,l);for(let c=s-l+8;c<s-10;c+=12)for(let h=r+6;h<r+o-8;h+=11){let u=t()>.6,d=t();i&&u&&(e.fillStyle=d>.3?`rgba(255,196,120,${.35+d*.6})`:"rgba(205,226,255,.75)",e.fillRect(h,c,5,6))}r+=o+t()*8}})}function am(){let i=new Uint16Array(262144),t=Ri.toHalfFloat(1);Ne(256,256,(n,s)=>{let r=s/2;n.globalCompositeOperation="lighter",n.translate(r,r);let o=Yn(3);for(let c=0;c<26;c++){n.rotate(o()*1.2);let h=r*(.35+o()*.6),u=n.createLinearGradient(0,0,h,0);u.addColorStop(0,"rgba(255,255,255,.2)"),u.addColorStop(.5,"rgba(255,255,255,.045)"),u.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=u,n.fillRect(0,-.8,h,1.6)}let a=[[0,1],[.06,.8],[.13,.2],[.26,.05],[.55,.012],[1,0]],l=n.getImageData(0,0,s,s);for(let c=0;c<s;c++)for(let h=0;h<s;h++){let u=Math.min(.9999,Math.hypot(h+.5-r,c+.5-r)/r),d=a.findIndex(v=>v[0]>u),[f,g]=a[d-1],[S,m]=a[d],p=(c*s+h)*4;i[p]=i[p+1]=i[p+2]=t,i[p+3]=Ri.toHalfFloat(Math.min(1,l.data[p+3]/255+g+(m-g)*(u-f)/(S-f)))}});let e=new is(i,256,256,ci,ze);return e.magFilter=We,e.minFilter=Jn,e.generateMipmaps=!0,e.needsUpdate=!0,e}function lm(){return Ne(128,128,(i,t)=>{let e=t/2,n=i.createRadialGradient(e,e,0,e,e,e);n.addColorStop(0,"rgba(255,255,255,.5)"),n.addColorStop(.5,"rgba(255,255,255,.35)"),n.addColorStop(.62,"rgba(255,255,255,.6)"),n.addColorStop(.75,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,t,t)})}function cm(){return Ne(128,128,(i,t)=>{let e=t/2,n=i.createRadialGradient(e,e,0,e,e,e);for(let[s,r]of[[0,.95],[.25,.62],[.5,.26],[.75,.07],[1,0]])n.addColorStop(s,`rgba(255,255,255,${r})`);i.fillStyle=n,i.fillRect(0,0,t,t)})}function hm(){return Ne(128,256,(i,t,e)=>{let n=i.createImageData(t,e);for(let s=0;s<e;s++)for(let r=0;r<t;r++){let o=s/e,a=.16+o*.34,l=Math.abs(r/t-.5)/a,c=Math.max(0,1-l*l)*Math.pow(1-o,1.5)*Math.min(1,o*12),h=(s*t+r)*4;n.data[h]=n.data[h+1]=n.data[h+2]=255,n.data[h+3]=c**1.6*255}i.putImageData(n,0,0)})}function um(i){return Ne(1024,1024,(t,e,n)=>{let s=Yn(i);t.lineCap="round";for(let r=0;r<210;r++){let o=s()*e,a=s()*n,l=16+s()*46;t.strokeStyle=`rgba(205,225,255,${.18+s()*.5})`,t.lineWidth=.8+s()*1.5,t.beginPath(),t.moveTo(o,a),t.lineTo(o-l*.1,a+l),t.stroke()}})}function dm(i,t,e,n){return Ne(e,n,s=>{s.textAlign="center",s.textBaseline="middle",s.fillStyle="#fff1d6",s.font=`600 ${n*.46}px Alexandria, sans-serif`,s.direction="ltr",s.fillText(i,e/2,n*.38),s.font=`500 ${n*.22}px Alexandria, sans-serif`,s.direction="rtl",s.fillText(t,e/2,n*.78)})}function fm(){let i=Yn(44);return ur(Ne(256,256,(t,e,n)=>{t.fillStyle="#8a4d1c",t.fillRect(0,0,e,n);for(let s=0;s<260;s++){let r=i()*e,o=i()*n,a=5+i()*17,l=4+i()*11;t.fillStyle=i()>.34?`rgba(28,12,6,${.35+i()*.5})`:`rgba(206,132,52,${.2+i()*.4})`;for(let c of[0,-e,e])for(let h of[0,-n,n])t.beginPath(),t.ellipse(r+c,o+h,a,l,i()*.3+s,0,7),t.fill()}}),1/.05,1/.05)}function pm(){return Ne(256,128,(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#fff3e2"),n.addColorStop(.2,"#f7dfc6"),n.addColorStop(.65,"#d9b898"),n.addColorStop(1,"#a98669"),i.fillStyle=n,i.fillRect(0,0,t,e);for(let[s,r]of[[0,26],[t,t-26]]){let o=i.createLinearGradient(s,0,r,0);o.addColorStop(0,"rgba(70,40,22,.5)"),o.addColorStop(1,"rgba(70,40,22,0)"),i.fillStyle=o,i.fillRect(0,0,t,e)}})}function mm(i){let t=Ne(256,256,(e,n,s)=>{e.fillStyle="#000",e.fillRect(0,0,n,s),e.translate(n*.2,s*.2),e.scale(n*.6/24,s*.6/24),e.strokeStyle="#fff",e.lineWidth=1.7,e.lineCap=e.lineJoin="round",e.stroke(new Path2D(i))});return t.colorSpace=jn,t}function ad(i){let t=Ne(1024,256,(e,n,s)=>{e.fillStyle="#000",e.fillRect(0,0,n,s),e.textAlign="center",e.textBaseline="middle",e.direction="rtl",e.font="600 150px Alexandria, sans-serif",e.fillStyle="#fff",e.fillText(i,n/2,s/2)});return t.colorSpace=jn,t}function gm(){return Ne(8,256,(i,t,e)=>{let n=i.createImageData(t,e);for(let s=0;s<e;s++)for(let r=0;r<t;r++){let o=(s*t+r)*4,a=(1-s/e)**2.6;n.data[o]=255,n.data[o+1]=214,n.data[o+2]=160,n.data[o+3]=255*a}i.putImageData(n,0,0)})}function ah(){return Ne(128,128,(i,t)=>{let e=i.createImageData(t,t);for(let n=0;n<t;n++)for(let s=0;s<t;s++){let r=Math.min(s,n,t-1-s,t-1-n)/(t*.34),o=Math.min(1,r);e.data[(n*t+s)*4+3]=255*o*o*(3-2*o)}i.putImageData(e,0,0)})}function ld(i,t){return Ne(1024,384,(e,n,s)=>{e.textAlign="center",e.textBaseline="middle",e.direction="rtl",e.font="600 210px Alexandria, sans-serif",t?(e.shadowColor="rgba(255,206,140,1)",e.shadowBlur=60,e.fillStyle="rgba(255,206,140,.5)",e.fillText(i,n/2,s/2)):(e.fillStyle="#fff",e.fillText(i,n/2,s/2))})}function _m(){return Ne(512,900,(i,t,e)=>{i.fillStyle="#fbfaf4",i.fillRect(0,0,t,e),i.fillStyle="#111";let n=(o,a,l,c)=>{i.save(),i.translate(o,a),i.rotate(c*Math.PI/2),i.fillRect(-l/2,-l/2,l/5,l);for(let h of[-.5,-.1,.3])i.fillRect(-l/2,h*l,l,l/5);i.restore()},s=Yn(8),r=110;[[1,150],[2,108],[3,78],[4,58],[5,42],[6,31],[7,22],[8,16]].forEach(([o,a])=>{for(let l=0;l<o;l++)n(t/2+(l-(o-1)/2)*a*1.75,r,a,s()*4|0);r+=a*.5+62,o===6&&(i.fillStyle="#2d8a4e",i.fillRect(90,r-34,t-180,4),i.fillStyle="#111")})})}function xm(){return ur(Ne(64,64,i=>{i.fillStyle="#f4efe9",i.fillRect(0,0,64,64),i.fillStyle="#b3161f";for(let[t,e]of[[0,0],[32,32]])i.fillRect(t,e,22,22),i.beginPath(),i.moveTo(t+22,e),i.lineTo(t+32,e),i.lineTo(t+22,e+10),i.fill(),i.beginPath(),i.moveTo(t,e+22),i.lineTo(t+10,e+22),i.lineTo(t,e+32),i.fill()}),1/.016,1/.016)}function cd(i=!1){let t=Yn(17);return Ne(1024,512,(e,n,s)=>{let r=e.createLinearGradient(0,0,0,s);(i?["#070a12","#151722","#1c1a1c","#100f11"]:["#eef4fa","#f7f2e6","#b9ab97","#8b847a"]).forEach((o,a)=>r.addColorStop([0,.42,.6,1][a],o)),e.fillStyle=r,e.fillRect(0,0,n,s);for(let o=0;o<46;o++){let a=t()*n,l=s*(.2+t()*.45),c=(30+t()*90)*(i?.28:1),h=e.createRadialGradient(a,l,0,a,l,c),u=(i?["255,190,110","255,226,180","170,200,255","255,96,70"]:["190,172,148","120,136,118","236,228,212","128,120,112"])[t()*4|0];h.addColorStop(0,`rgba(${u},.6)`),h.addColorStop(1,`rgba(${u},0)`),e.fillStyle=h,e.fillRect(a-c,l-c,c*2,c*2)}})}function ym(i,t){let e=i.image,n=e.width,s=e.height,r=e.getContext("2d").getImageData(0,0,n,s).data,o=(l,c)=>r[((c+s)%s*n+(l+n)%n)*4]/255,a=Ne(n,s,l=>{let c=l.createImageData(n,s);for(let h=0;h<s;h++)for(let u=0;u<n;u++){let d=(o(u-1,h)-o(u+1,h))*t,f=(o(u,h+1)-o(u,h-1))*t,g=Math.hypot(d,f,1),S=(h*n+u)*4;c.data[S]=(d/g+1)*127.5,c.data[S+1]=(f/g+1)*127.5,c.data[S+2]=(1/g+1)*127.5,c.data[S+3]=255}l.putImageData(c,0,0)});return a.colorSpace=jn,a}var Ca={cols:8,rows:20};function vm(i,t){let e=Yn(i),n=768,s=n/Ca.cols,r=n/Ca.rows,o=5;return Ne(n,n,a=>{t.base(a,n,e);for(let l=0;l<Ca.rows;l++)for(let c=-1;c<Ca.cols;c++){let h=[e(),e(),e()],u=(c+l%2/2)*s+o/2,d=l*r+o/2;if(c<0&&l%2===0)continue;let f=c<0?0:1;t.brick(a,u,d,s-o,r-o,c<0||l%2&&c===Ca.cols-1?[.5,.4,.6]:h,e,f)}})}function Mm(){let i=vm(7,{base:(t,e,n)=>{t.fillStyle="#3a3a3a",t.fillRect(0,0,e,e);for(let s=0;s<9e3;s++){let r=40+n()*50|0;t.fillStyle=`rgb(${r},${r},${r})`,t.fillRect(n()*e,n()*e,2,2)}},brick:(t,e,n,s,r,o,a)=>{let l=178+o[0]*60|0;t.fillStyle=`rgb(${l},${l},${l})`,t.beginPath(),t.roundRect(e,n,s,r,5),t.fill();for(let c=0;c<26;c++){let h=l-46+a()*60|0;t.fillStyle=`rgba(${h},${h},${h},.55)`,t.fillRect(e+a()*(s-4),n+a()*(r-3),1+a()*5,1+a()*2)}}});return ur(ym(i,2.6))}function Sm(i,t,e){return ur(vm(e,{base:(n,s,r)=>{n.fillStyle=t,n.fillRect(0,0,s,s);for(let o=0;o<12e3;o++)n.fillStyle=`rgba(${r()>.5?"255,250,235":"20,12,8"},.1)`,n.fillRect(r()*s,r()*s,2,2)},brick:(n,s,r,o,a,l,c)=>{n.fillStyle=i[l[1]*i.length|0],n.beginPath(),n.roundRect(s,r,o,a,4),n.fill(),n.fillStyle=l[2]>.5?`rgba(255,235,210,${(l[2]-.5)*.24})`:`rgba(15,6,4,${(.5-l[2])*.5})`,n.fill();for(let h=0;h<34;h++)n.fillStyle=`rgba(${c()>.45?"20,8,5":"255,232,205"},${.06+c()*.16})`,n.fillRect(s+c()*(o-5),r+c()*(a-3),1+c()*6,1+c()*2.4)}}))}function hd(i){let t=Yn(58);return Ne(1024,512,e=>{e.fillStyle="#000",e.fillRect(0,0,1024,512);for(let n=0;n<8;n++){let s=n%4*256,r=(n>>2)*256,o=![2,5,7].includes(n),a=n!==4,l=t(),c=t();if(e.save(),e.beginPath(),e.rect(s,r,256,256),e.clip(),i){if(o){let h=e.createLinearGradient(0,r,0,r+256);h.addColorStop(0,a?"#ffd79a":"#dce9ff"),h.addColorStop(.55,a?"#e79a4a":"#9db6d8"),h.addColorStop(1,a?"#8a4a1c":"#4d6280"),e.fillStyle=h,e.fillRect(s,r,256,256),e.fillStyle="rgba(50,22,8,.6)",n%3===0?(e.beginPath(),e.arc(s+60+c*120,r+190,26,0,7),e.fill(),e.fillRect(s+25+c*120,r+214,70,60)):e.fillRect(s+30+c*90,r+170,90,90)}}else{let h=e.createLinearGradient(s,r,s+256,r+256);h.addColorStop(0,"#2b3640"),h.addColorStop(.5,"#10161c"),h.addColorStop(1,"#1b242c"),e.fillStyle=h,e.fillRect(s,r,256,256)}if(o||!i){let h=40+l*46;for(let u of[0,1])for(let d=0;d<5;d++)e.fillStyle=i?`rgba(${a?"190,104,44":"120,138,168"},${.5+d%2*.3})`:`rgba(${140+d%2*30},${124+d%2*28},${104+d%2*26},.75)`,e.fillRect(u?s+256-h+d*h/5:s+d*h/5,r,h/5+1,256)}e.restore()}})}function ud(i,t,e){return Ne(1024,384,(n,s,r)=>{let o=Yn(t),a=128;n.fillStyle=e?"#000":i.bg,n.fillRect(0,0,s,a),n.strokeStyle=i.fg,n.globalAlpha=e?.35:.5,n.lineWidth=4,n.strokeRect(14,14,s-28,a-28),n.globalAlpha=1,n.fillStyle=i.fg,n.font="600 78px Alexandria, sans-serif",n.textAlign="center",n.textBaseline="middle",n.direction="rtl",n.fillText(i.name,s/2,a/2+4);let l=n.createLinearGradient(0,a,0,r);l.addColorStop(0,e?"#fff0cf":"#2a3138"),l.addColorStop(1,e?"#c58a48":"#14181c"),n.fillStyle=l,n.fillRect(0,a,s,r-a);for(let c=0;c<4;c++){let h=a+58+c*58;for(let[u,d]of[[20,330],[690,1004]]){n.fillStyle=e?"#6a3a18":"#3a3026",n.fillRect(u,h,d-u,7);for(let f=u+6;f<d-24;f+=24+o()*10){let g=18+o()*24;n.fillStyle=`hsl(${20+o()*60+(o()>.75?160:0)},${e?48:28}%,${e?42+o()*24:24+o()*18}%)`,n.fillRect(f,h-g,17+o()*5,g)}}}n.fillStyle=e?"rgba(86,44,16,.8)":"#2c241c",n.fillRect(400,a+150,220,r),n.fillStyle=e?"rgba(40,18,8,.85)":"#1a1512",n.beginPath(),n.arc(520,a+92,24,0,7),n.fill(),n.fillRect(490,a+114,62,46)})}function bm(i,t){return Ne(512,16,e=>{for(let n=0;n<16;n++)e.fillStyle=n%2?i:t,e.fillRect(n*32,0,32,16)})}function dd(i,t=2){let e=Yn(i);return ur(ym(Ne(256,256,n=>{n.fillStyle="#555",n.fillRect(0,0,256,256);for(let s=0;s<2600;s++){let r=60+e()*195|0;n.fillStyle=`rgb(${r},${r},${r})`,n.beginPath(),n.arc(e()*256,e()*256,1.5+e()*3.5,0,7),n.fill()}}),t))}function Em(){return Ne(256,32,i=>{i.fillStyle="#f4efe2",i.fillRect(0,0,256,32),i.fillStyle="#111";for(let t=0;t<16;t++)i.fillRect(t*16,t%2*16,16,16)})}var T=i=>i/1e3,Tm={wood:["color","normal","rough"],floor:["color","rough"],marble:["color","rough"],wall:["color","normal","rough"],asphalt:["color","normal","rough"],pavers:["color","normal","rough"],leather:["color","normal","rough"],cloth:["normal"]};async function Am(i="materials/",t=Object.keys(Tm)){let e=new ca,n={};return await Promise.all(Object.entries(Tm).filter(([s])=>t.includes(s)).flatMap(([s,r])=>r.map(async o=>{n[s]??(n[s]={});try{let a=`${i}${s}-${o}.webp`,l=await e.loadAsync(a).catch(()=>e.loadAsync(a));l.wrapS=l.wrapT=ts,l.anisotropy=8,o==="color"&&(l.colorSpace=rn),n[s][o]=l}catch{console.warn("\u062E\u0627\u0645\u0629 \u0646\u0627\u0642\u0635\u0629:",s,o)}}))),n}async function Rm(i,t="materials/light.hdr"){let e=new ho(i);try{let n=await new rh().loadAsync(t);n.mapping=ao;let s=e.fromEquirectangular(n).texture;return n.dispose(),s}catch{return e.fromScene(new oh,.03).texture}finally{e.dispose()}}function Gi(i={},t=1,{bump:e=1,...n}={}){let s=o=>{if(!o)return null;let a=o.clone();return a.repeat.setScalar(1/t),a},r=new ge({map:s(i.color),normalMap:s(i.normal),roughnessMap:s(i.rough),...n});return r.normalScale.setScalar(e),r.userData.metric=!0,r}function wm(i){return i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
      float wh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float wn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(wh(i),wh(i+vec2(1,0)),f.x),mix(wh(i+vec2(0,1)),wh(i+vec2(1,1)),f.x),f.y); }`).replace("#include <map_fragment>",`#include <map_fragment>
      #ifdef USE_MAP
      { vec2 q = vMapUv*WOOD; float tone = wn(q*vec2(9.,1.3))*.6+wn(q*vec2(2.3,.7)+7.)*.4; diffuseColor.rgb *= mix(vec3(.74,.70,.67), vec3(1.17,1.13,1.08), tone);
        float mid = 1.-smoothstep(.2,.8,fwidth(q.x)*420.); if (mid > 0.) diffuseColor.rgb *= 1.+mid*.34*(wn(q*vec2(420.,9.))*.6+wn(q*vec2(170.,4.)+3.)*.4-.5);
        float near = 1.-smoothstep(.15,.6,fwidth(q.x)*1400.); if (near > 0.) diffuseColor.rgb *= 1.-.3*near*smoothstep(.62,.9,wn(q*vec2(1400.,46.))); }
      #endif`).replace("#include <common>",`#include <common>
#define WOOD ${(1/i.map.repeat.x).toFixed(3)}`)},i}function lh(i,t,e){let n=i.onBeforeCompile,s=o=>`vec3(${o.map(a=>a.toFixed(4)).join(",")})`,r=t.map(([o,a,l,c,h])=>{let u=new U(...a).sub(new U(...o)).normalize();return`l = ${s(o)}-vWash; q = dot(l,l); l *= inversesqrt(q); e += ${l.toFixed(2)}*smoothstep(${c.toFixed(4)},${h.toFixed(4)},-dot(l,${s(u.toArray())}))*max(0.,dot(l,wn0))/q;`}).join(`
`);return i.onBeforeCompile=(o,a)=>{n?.call(i,o,a),o.uniforms.washGain=e,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWash;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vWash = (modelMatrix*vec4(transformed,1.)).xyz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWash; uniform float washGain;`).replace("#include <opaque_fragment>",`{ vec3 wn0 = inverseTransformDirection(normal, viewMatrix), l; float q, e = 0.;
${r}
outgoingLight += diffuseColor.rgb*vec3(1.,.83,.66)*e*washGain*.31831; }
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>`washed${t.length}${r.length}${i.uuid}`,i}function Cm(i,t){let e=(o,a,l=!0)=>{let c=Gi(t.wood,o,{envMap:i,roughness:.8,bump:.7,...a}),h=new ss;return t.wood?.color?l?(ge.prototype.copy.call(h,c),h.defines={STANDARD:"",PHYSICAL:""},h.clearcoat=.32,h.clearcoatRoughness=.34,h.userData.metric=!0,wm(h)):wm(c):(c.color.set("#5a3724"),c)},n=o=>new ge({envMap:i,...o}),s=sm(),r=o=>{let a=n({metalness:1,roughnessMap:s,bumpMap:s,bumpScale:.12,...o});return a.userData.metric=!0,a};return{env:i,tex:t,walnut:e(.8,{color:"#cdb49d",envMapIntensity:1}),joinery:e(1.5,{color:"#b59c86",envMapIntensity:.75,roughness:.68},!1),brass:r({color:"#bb9459",roughness:.46,envMapIntensity:.95}),steel:r({color:"#a9adb2",roughness:.45,envMapIntensity:.75}),leather:Gi(t.leather,.35,{envMap:i,color:"#e0c0a8",roughness:.85,envMapIntensity:.6,bump:.9}),black:new ge({color:"#070707",roughness:1}),rubber:new ge({color:"#17181a",roughness:.85}),device:n({color:"#3f454c",roughness:.6,envMapIntensity:.4}),pcb:n({color:"#1e5a3c",roughness:.6,envMapIntensity:.4}),alu:r({color:"#c8ccd0",metalness:.92,roughness:.55,envMapIntensity:.75}),pom:n({color:"#d3c39a",roughness:.5,envMapIntensity:.5}),roller:n({color:"#34373b",roughness:.8,envMapIntensity:.35}),bed:n({color:"#dfe2e0",roughness:.6,envMapIntensity:.4}),can:r({color:"#7d838a",metalness:.9,roughness:.5,envMapIntensity:.7}),copper:n({color:"#c98a4b",metalness:1,roughness:.35,envMapIntensity:.8}),film:n({color:"#cfdde6",roughness:.15,transparent:!0,opacity:.8,envMapIntensity:.6}),plastic:n({color:"#15171a",roughness:.55,envMapIntensity:.4})}}function dr(i,{keep:t=!1,shift:e=[0,0],turn:n=!1}={}){let s=i.index?i.toNonIndexed():i;t||s.computeVertexNormals();let r=s.attributes.position,o=s.attributes.normal,a=new Float32Array(r.count*2);for(let l=0;l<r.count;l++){let c=l-l%3,h=p=>Math.abs(o[p](c)+o[p](c+1)+o[p](c+2)),u=r.getX(l),d=r.getY(l),f=r.getZ(l),g=h("getX"),S=h("getY"),m=h("getZ")+1e-4;S>g&&S>m?(a[l*2]=f,a[l*2+1]=u):g>m?(a[l*2]=f+.37,a[l*2+1]=d):n?(a[l*2]=d,a[l*2+1]=u):(a[l*2]=u,a[l*2+1]=d),a[l*2]+=e[0],a[l*2+1]+=e[1]}return s.setAttribute("uv",new tn(a,2)),s}function Ot(i,t,{cast:e=!0,receive:n=!0}={}){let s=new qt(i,t);return s.castShadow=e,s.receiveShadow=n,s}function Mi(i,t,{closed:e=!1,up:n=[0,0,1],scale:s=()=>1}={}){let r=i.length,o=t.length,a=[],l=[],c=[],h=new U(...n),u=new U,d=new U,f=new U,g=0;for(let m=0;m<r;m++){let p=i[e?(m+r-1)%r:Math.max(0,m-1)],v=i[e?(m+1)%r:Math.min(r-1,m+1)];u.subVectors(v,p).normalize(),d.crossVectors(h,u).normalize(),f.crossVectors(u,d),m&&(g+=i[m].distanceTo(i[m-1]));let E=s(m/(r-1));t.forEach(([x,b],M)=>{let _=i[m].clone().addScaledVector(d,x*E).addScaledVector(f,b*E);a.push(_.x,_.y,_.z),l.push(g,M*.003)})}for(let m=0;m<(e?r:r-1);m++)for(let p=0;p<o;p++){let v=m*o+p,E=m*o+(p+1)%o,x=(m+1)%r*o+p,b=(m+1)%r*o+(p+1)%o;c.push(v,E,x,E,b,x)}if(!e)for(let[m,p]of[[0,1],[(r-1)*o,-1]])for(let v=1;v<o-1;v++)p>0?c.push(m,m+v+1,m+v):c.push(m,m+v,m+v+1);let S=new Se;return S.setAttribute("position",new Jt(a,3)),S.setAttribute("uv",new Jt(l,2)),S.setIndex(c),S.computeVertexNormals(),S}var ti=(i,t,e=8,n=1)=>Array.from({length:e},(s,r)=>{let o=r/e*Math.PI*2,a=Math.cos(o),l=Math.sin(o);return[i/2*Math.sign(a)*Math.abs(a)**n,t/2*Math.sign(l)*Math.abs(l)**n]});function nM(i,t,e,n){let s=[],r=[],o=[i/2,t/2,e/2],a=(u,d)=>u.map((f,g)=>f*(g===d?o[g]:o[g]-n)),l=(u,d)=>u.map((f,g)=>g===d?f:0),c=(u,d,f)=>{let[g,S,m]=[u,d,f].map(([b,M])=>a(b,M)),p=S.map((b,M)=>b-g[M]),v=m.map((b,M)=>b-g[M]),E=[p[1]*v[2]-p[2]*v[1],p[2]*v[0]-p[0]*v[2],p[0]*v[1]-p[1]*v[0]],x=E[0]*g[0]+E[1]*g[1]+E[2]*g[2]>0;for(let[b,M]of x?[u,d,f]:[u,f,d])s.push(...a(b,M)),r.push(...l(b,M))};for(let u=0;u<3;u++){let d=(u+1)%3,f=(u+2)%3,g=(S,m,p)=>{let v=[0,0,0];return v[u]=S,v[d]=m,v[f]=p,v};for(let S of[-1,1]){let m=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([p,v])=>[g(S,p,v),u]);c(m[0],m[1],m[2]),c(m[0],m[2],m[3])}for(let S of[-1,1])for(let m of[-1,1]){let p=g(-1,S,m),v=g(1,S,m);c([p,d],[v,d],[v,f]),c([p,d],[v,f],[p,f])}}for(let u of[-1,1])for(let d of[-1,1])for(let f of[-1,1]){let g=[u,d,f];c([g,0],[g,1],[g,2])}let h=new Se;return h.setAttribute("position",new Jt(s,3)),h.setAttribute("normal",new Jt(r,3)),h.setAttribute("uv",new Jt(new Float32Array(s.length/3*2),2)),h}function vt(i,t,e,n,s,r,o,a){let l=o.userData.metric,c=l&&Math.min(i,t,e)>=11?Math.min(i>300||t>300?1.8:1.1,Math.min(i,t,e)*.2):0,h=c>.25?nM(T(i),T(t),T(e),T(c)):new on(T(i),T(t),T(e));if(h.translate(T(n),T(s),T(r)),l){let u=Math.abs(Math.sin(n*12.9+s*78.2+r*37.7+i)*4375.8)%1;h=dr(h,{keep:c>.25,shift:[u*3.1,u*7.3%1],turn:i>t*5})}return Ot(h,o,a)}function _e(i,t,e,n=24){return Ot(new Dn(T(i),T(i),T(t),n),e)}function fr(i,t,e,n,s,r=0,o=0){let a=t.z-i.z,l=t.y-i.y,c=Math.hypot(a,l),h=new on(T(e),T(n),T(c)),u=Ot(s.userData.metric?dr(h):h,s);return u.rotation.x=-Math.atan2(l,a),u.position.set(T(r),T((i.y+t.y)/2+a/c*o),T((i.z+t.z)/2-l/c*o)),u}function ds(i){i.updateMatrixWorld(!0);let t=i.matrixWorld.clone().invert(),e=new Map,n=[];(function s(r){if(!(r!==i&&(r.userData.dyn||r.isLight))){if(r.isMesh&&!Array.isArray(r.material)&&!r.isInstancedMesh&&r.constructor===qt){let o=[r.material.uuid,r.castShadow,r.receiveShadow,r.renderOrder,r.layers.mask].join(),a=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();for(let l of Object.keys(a.attributes))["position","normal","uv"].includes(l)||a.deleteAttribute(l);a.clearGroups(),a.applyMatrix4(new he().multiplyMatrices(t,r.matrixWorld)),e.has(o)||e.set(o,{like:r,list:[]}),e.get(o).list.push(a),n.push(r)}for(let o of[...r.children])s(o)}})(i);for(let s of n)if(s!==i){for(let r of[...s.children])s.parent.attach(r);s.removeFromParent()}for(let{like:s,list:r}of e.values()){let o=new qt(sh(r),s.material);o.castShadow=s.castShadow,o.receiveShadow=s.receiveShadow,o.renderOrder=s.renderOrder,o.layers.mask=s.layers.mask,i.add(o)}return i}function Pm(){let i=[];return{list:i,add(t,e,n){let s=new ne;return s.name=e,s.userData={dyn:!0,kind:n},t.add(s),i.push({id:e,kind:n,g:s,home:s.position.clone()}),s},seal(){for(let t of i){let e=t.g.userData.dyn;t.g.userData.dyn=!1,ds(t.g),t.g.userData.dyn=e}}}}var Im=new U,Lm=new U,fd=new U,fs=new Ce,Pa=new Sn,Dm=new Ce,iM=new he().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function Nm(i,t,e,n,s){if(fd.copy(i.position).sub(t).dot(e)<=0)return!1;Im.set(0,0,-1).applyQuaternion(i.quaternion).reflect(e),Lm.set(0,1,0).applyQuaternion(i.quaternion).reflect(e),n.position.copy(fd).reflect(e).add(t),n.up.copy(Lm),n.lookAt(fd.copy(n.position).add(Im)),n.projectionMatrix.copy(i.projectionMatrix),n.projectionMatrix.elements[8]*=-1,n.near=i.near,n.far=i.far,n.updateMatrixWorld(),n.matrixWorldInverse.copy(n.matrixWorld).invert(),s.copy(iM).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse),Pa.setFromNormalAndCoplanarPoint(e,t).applyMatrix4(n.matrixWorldInverse),fs.set(Pa.normal.x,Pa.normal.y,Pa.normal.z,Pa.constant);let r=n.projectionMatrix.elements;return Dm.set((Math.sign(fs.x)+r[8])/r[0],(Math.sign(fs.y)+r[9])/r[5],-1,(1+r[10])/r[14]),fs.multiplyScalar(2/fs.dot(Dm)),r[2]=fs.x,r[6]=fs.y,r[10]=fs.z+1-5e-4,r[14]=fs.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),!0}function pd(i,{size:t=512,gain:e=1}={}){let n=new Ye(t,t,{type:ze,generateMipmaps:!0,minFilter:Jn}),s=new Qe,r=new U,o=new U(0,1,0),a={tMirror:{value:n.texture},mirrorView:{value:new he},mirrorGain:{value:0}};return i.onBeforeCompile=l=>{Object.assign(l.uniforms,a),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 mirrorView; varying vec4 vMirror;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vMirror = mirrorView*modelMatrix*vec4(transformed,1.);`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tMirror; uniform float mirrorGain; varying vec4 vMirror;`).replace("#include <opaque_fragment>",`
      { vec2 uv = vMirror.xy/vMirror.w; float f = .05+.95*pow(1.-saturate(dot(normal,normalize(vViewPosition))),5.), g = .9+roughnessFactor*.5;
        vec3 m = vec3(0.); for (int i = 0; i < 6; i++) { float a = float(i)*2.4; m += textureLod(tMirror, uv+vec2(cos(a),sin(a)*1.7)*.0035*sqrt(float(i))*g, 1.4).rgb; }
        outgoingLight += min(m/6.,vec3(2.5))*f*mirrorGain*step(.9,inverseTransformDirection(normal,viewMatrix).y)*(1.-roughnessFactor*.4); }
      #include <opaque_fragment>`)},{render(l,c,h,u,d,f){let g=Nm(c,r.set(0,d,0),o,s,a.mirrorView.value);if(a.mirrorGain.value=0,!g)return;let S=Math.max(1,Math.round(t*u/h));n.height!==S&&n.setSize(t,S),a.tMirror.value=null,l.setRenderTarget(n),l.clear(),f(s),l.setRenderTarget(null),a.tMirror.value=n.texture,a.mirrorGain.value=e}}}function Um(i){let t=new Ye(512,512,{type:ze}),e=new Qe,n=new Un({uniforms:{map:{value:t.texture},view:{value:new he},gain:{value:0}},transparent:!0,depthWrite:!1,blending:an,vertexShader:"uniform mat4 view;varying vec4 vP;void main(){vP=view*modelMatrix*vec4(position,1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D map;uniform float gain;varying vec4 vP;void main(){gl_FragColor=vec4(texture2DProj(map,vP).rgb*gain,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),s=new qt(new Te(1,1),n);s.renderOrder=5,s.userData.dyn=!0,s.visible=!1;function r(c){let[h,u]=i[c],d=u[0]-h[0],f=u[1]-h[1];s.scale.set(i.w,Math.hypot(d,f),1),s.rotation.x=Math.atan2(d,f),s.position.set(0,(h[1]+u[1])/2,(h[0]+u[0])/2).add(new U(0,-d,f).normalize().multiplyScalar(.0028))}r("recessed");let o=new U,a=new U;function l(c,h,u,d,f){if(s.updateWorldMatrix(!0,!1),a.setFromMatrixPosition(s.matrixWorld),o.set(0,0,1).transformDirection(s.matrixWorld),!Nm(h,a,o,e,n.uniforms.view.value))return!1;let g=Math.min(1024,Math.round(u)),S=Math.max(1,Math.round(g*d/u));return(t.width!==g||t.height!==S)&&t.setSize(g,S),s.visible=!1,c.setRenderTarget(t),c.clear(),f(e),c.setRenderTarget(null),s.visible=!0,!0}return{quad:s,place:r,render:l,gain:c=>{n.uniforms.gain.value=c}}}var Fm={cars:"M3 17v-4l2.4-5.2h13.2L21 13v4M2.6 17h18.8M6 17v2.4M18 17v2.4M5.8 13.4h2.4M15.8 13.4h2.4",rain:"M7.4 3.5 5.6 9M13 3.5 11.2 9M18.6 3.5 16.8 9M9.6 11 7.8 16.5M15.2 11l-1.8 5.5M3 20.5h18",city:"M4 20.5V9.5h6v11M10 20.5v-16h6v16M16 20.5v-9h4v9M2.6 20.5h18.8M6.4 13h1.2M6.4 16.5h1.2M12.4 8h1.2M12.4 11.6h1.2M12.4 15.2h1.2"};var{W:pr,D:Ue,H:ui,wall:La,lip:Vi,fasciaLow:wn,fasciaTop:Bn,lens:Ia}=oe,Fe=pr-La*2;function Om(i,t){let e=(lt,ct)=>{let wt=new ss({color:"#000",roughness:.02,specularColor:lt,envMap:i.env,envMapIntensity:ct,transparent:!0,depthWrite:!1,blending:rc,blendSrc:ro,blendDst:ro,blendSrcAlpha:ro,blendDstAlpha:pa});return wt.onBeforeCompile=I=>{I.fragmentShader=I.fragmentShader.replace("#include <dithering_fragment>","gl_FragColor.a = clamp(max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b)),0.,1.);")},wt},n=new ne,s=Ze(),r=oe.glassTilt*Math.PI/180,o=lt=>t.add(n,lt,"shell"),a=(lt,ct,wt,I="z",w=3.2)=>{let W=_e(w,2,i.steel,6);return I==="z"?W.rotation.x=Math.PI/2:I==="x"&&(W.rotation.z=Math.PI/2),W.position.set(T(lt),T(ct),T(wt)),W},l=t.add(n,"base","base");l.add(vt(pr+4,7,Ue+4,0,6.5,0,i.brass),vt(Fe,3,Ue-24,0,10.4,0,i.black));for(let lt of[-1,1])for(let ct of[-1,1]){let wt=_e(13,3,i.rubber);wt.position.set(T(lt*195),T(1.5),T(ct*195)),l.add(wt)}let c=(lt,ct,wt)=>{let I=lt.length,w=St=>{let ut=lt[St],j=lt[(St+1)%I],rt=Math.hypot(j.z-ut.z,j.y-ut.y),Lt=[(j.z-ut.z)/rt,(j.y-ut.y)/rt];return{p:[ut.z-Lt[1]*ct,ut.y+Lt[0]*ct],u:Lt}},W=lt.map((St,ut)=>{let{p:j,u:rt}=w((ut+I-1)%I),{p:Lt,u:P}=w(ut),X=((Lt[0]-j[0])*P[1]-(Lt[1]-j[1])*P[0])/(rt[0]*P[1]-rt[1]*P[0]);return[j[0]+rt[0]*X,j[1]+rt[1]*X,rt,P]}),st=new en,J=(St,ut)=>[-T(St),T(ut)];return W.forEach(([St,ut,j,rt],Lt)=>{st[Lt?"lineTo":"moveTo"](...J(St-j[0]*wt,ut-j[1]*wt)),st.quadraticCurveTo(...J(St,ut),...J(St+rt[0]*wt,ut+rt[1]*wt))}),st.closePath(),st},h=(lt,ct,wt)=>{let I=c(lt,-.8,5.5);I.holes.push(c(lt,2.2,3.5));let w=.5,W=new Nn(I,{depth:T(wt-w*2),bevelSize:T(w),bevelThickness:T(w),bevelOffset:-T(w),bevelSegments:2,curveSegments:8});W.rotateY(Math.PI/2),W.translate(T(ct-wt/2+w),0,0);let st=W.attributes.position,J=W.attributes.normal,St=W.attributes.uv;for(let ut=0;ut<st.count;ut++){let j=Math.abs(J.getX(ut))>.7,rt=j?1:-J.getZ(ut),Lt=j?0:J.getY(ut);St.setXY(ut,st.getY(ut)*rt+st.getZ(ut)*Lt,j?st.getZ(ut):st.getX(ut))}return Ot(W,i.brass)},u=[{z:-Ue/2,y:10},{z:Ue/2,y:10},Vi,wn,Bn,{z:-Ue/2,y:ui}],d=c(u,1.2,4.5),f={};for(let lt of[-1,1]){let ct=f[lt]=o(lt>0?"sideR":"sideL"),wt=new Nn(d,{depth:T(La),bevelEnabled:!1});wt.rotateY(Math.PI/2),wt.translate(T(lt<0?-pr/2:pr/2-La),0,0),ct.add(Ot(dr(wt),i.walnut));let I=lt*(pr/2-La/2);ct.add(h(u,I,La+1.2));let w=new en([[-Ue/2+12,12],[Ue/2-12,12],[Vi.z-13,Vi.y-4],[wn.z-10,wn.y],[Bn.z-10,ui-13],[-Ue/2+12,ui-13]].map(([st,J])=>new pt(-T(st),T(J)))),W=new Nn(w,{depth:T(.6),bevelEnabled:!1});W.rotateY(Math.PI/2),W.translate(T(lt<0?-Fe/2:Fe/2-.6),0,0),ct.add(Ot(W,i.black));for(let st of[-5,5])ct.add(fr({z:s.glass.bottom.z+st,y:s.glass.bottom.y},{z:s.glass.top.z+st,y:s.glass.top.y},6,2,i.plastic,lt*(Fe/2-3.6)));for(let[st,J]of[[-190,18],[190,18],[-190,ui-19],[60,ui-19]])ct.add(vt(2,12,26,lt*(Fe/2-1.8),J,st,i.steel)),ct.add(a(lt*(Fe/2-3.4),J,st-7,"x",2.4),a(lt*(Fe/2-3.4),J,st+7,"x",2.4))}let g=o("back");g.add(vt(Fe,ui-24,12,0,ui/2-1,-Ue/2+6,i.walnut),vt(Fe,ui-26,1.4,0,ui/2,-Ue/2+12.6,i.black));for(let lt of[-1,1]){let ct=_e(9,5,i.steel);ct.rotation.x=Math.PI/2,ct.position.set(T(lt*180),T(ui-40),T(-Ue/2-2)),g.add(ct,vt(14,2.5,3,lt*180,ui-40,-Ue/2-5,i.steel))}for(let lt=0;lt<7;lt++)g.add(vt(40,2.4,1,130,45+lt*6,-Ue/2-.4,i.black));g.add(vt(52,31,1.4,-136,69.5,-Ue/2-.5,i.plastic)),o("roof").add(vt(Fe,12,Ue/2+Bn.z-12,0,ui-6,(Bn.z-Ue/2+12)/2,i.walnut),vt(Fe,1,Ue/2+Bn.z-24,0,ui-12.6,(Bn.z-Ue/2)/2,i.black));let m=o("lip");m.add(vt(Fe,Vi.y-10,12,0,(Vi.y+10)/2,Ue/2-6,i.walnut),vt(Fe,3,15,0,Vi.y+1,Ue/2-6.5,i.brass),vt(Fe,Vi.y-14,1,0,(Vi.y+8)/2,Ue/2-12.6,i.black));{let lt=i.brass.clone();Object.assign(lt,{alphaMap:ad("\u0639\u062F\u0633\u0629 \u062F\u0631\u0627\u064A\u0641"),transparent:!0,depthWrite:!1,bumpMap:null,roughnessMap:null,roughness:.55,envMapIntensity:2.2}),lt.color.set("#e0b878");let ct=new qt(new Te(T(120),T(30)),lt);ct.position.set(0,T(90),T(Ue/2+.25)),ct.renderOrder=1,ct.receiveShadow=!0,m.add(ct)}let p={};Object.entries(Fm).forEach(([lt,ct],wt)=>{let I=T((1-wt)*36),w=T(38),W=T(Ue/2);((j,rt)=>(j.rotation.x=Math.PI/2,j.position.set(I,w,W+T(rt)),m.add(j),j))(Ot(new Xn([[9.6,-.4],[12.2,-.4],[12.2,.8],[11.6,1.5],[10.2,1.5],[9.6,.9]].map(([j,rt])=>new pt(T(j),T(rt))),48),i.brass),0);let J=new ne;J.userData.dyn=!0,m.add(J),J.position.set(I,w,W);{let j=Ot(new Xn([[0,2.2],[7.6,2.4],[8.8,1.9],[9.3,.9],[9.3,-.4]].map(([Lt,P])=>new pt(T(Lt),T(P))),48),new ge({color:"#14110f",roughness:.32,envMap:i.env,envMapIntensity:.7,side:Le})),rt=_e(8,11,i.plastic);j.rotation.x=rt.rotation.x=Math.PI/2,rt.position.z=T(-18),J.add(j,rt)}let St=new le({alphaMap:mm(ct),transparent:!0,depthWrite:!1}),ut=new qt(new Te(T(17),T(17)),St);ut.position.z=T(2.7),ut.renderOrder=1,J.add(ut),p[lt]={face:St,cap:J,home:W}});let v=(lt,ct=0)=>{for(let wt in p){let I=p[wt],w=wt===lt;I.face.color.set("#ffe2ad").multiplyScalar(w?2.1:.3),I.cap.position.z=I.home-(w?T(1.5)*ct:0)}};v("cars");let E=o("apron"),x=s.glass.bottom.z;E.add(vt(Fe-2,2,Ue/2-x-14,0,60,(Ue/2+x-13)/2,i.black),vt(Fe-2,s.glass.bottom.y-12,1.6,0,(s.glass.bottom.y+12)/2,x,i.black));let b=He(wn,Bn,.5),M=Math.atan2(wn.z-Bn.z,Bn.y-wn.y),_=o("sign");_.add(fr(wn,Bn,Fe,8,i.walnut,0,4),vt(Fe,3,14,0,wn.y,wn.z-6,i.brass));let y=new le({map:dm("NIGHT DRIVE","\u0627\u0644\u0642\u064A\u0627\u062F\u0629 \u0627\u0644\u0644\u064A\u0644\u064A\u0629",2048,256),transparent:!0,toneMapped:!1}),R=new qt(new Te(T(400),T(50)),y);R.rotation.x=-M,R.position.set(0,T(b.y)+Math.sin(M)*6e-4,T(b.z)+Math.cos(M)*6e-4),_.add(R);let A=o("signLight"),L=new le({color:"#fff0c9"}),N=new ge({color:"#f3efe6",roughness:.6});A.add(fr(He(wn,Bn,.12),He(wn,Bn,.8),Fe-64,3,N,0,10),fr(He(wn,Bn,.3),He(wn,Bn,.6),Fe-70,1.6,i.alu,0,18));for(let lt=0;lt<16;lt++){let ct=He(wn,Bn,.45);A.add(vt(5,3,1,-157.5+lt*21,ct.y-6,ct.z-16,L,{cast:!1}))}let O=lt=>{let ct=He(wn,Bn,hi.up),wt=new ne;return wt.position.set(T(hi.x),T(ct.y-Math.sin(M)*lt),T(ct.z-Math.cos(M)*lt)),wt.rotation.x=-M,wt},D=O(0);D.add(Ot(new vi(T(5),T(1.1),12,40),i.brass));{let lt=_e(4.4,1,N);lt.rotation.x=Math.PI/2,D.add(lt)}_.add(D);let k=o("sensor"),z=O(hi.depth);z.add(vt(hi.w,14,1.6,0,0,0,i.pcb),vt(5,5,1.6,0,0,1.6,i.plastic),vt(9,4,3,0,-4.6,-2,i.pom)),k.add(z),o("sensorWire").add(Ot(new Oi(new oi([[hi.x,459,96],[197,478,70],[200,484,20],[200,484,-170],[200,470,-206],[200,120,-207],[196,62,-196],[177,45,-158]].map(lt=>new U(...lt.map(T))),!1,"catmullrom",.3),90,T(1.1),8),new ge({color:"#1b1c1e",roughness:.9})));let H=o("glass"),tt=e("#8fe3c0",.1),Y={recessed:fr(s.glass.bottom,s.glass.top,Fe-4,4,tt),flush:fr(Vi,wn,Fe-4,4,tt)};for(let lt of Object.values(Y))lt.castShadow=!1,lt.renderOrder=3,lt.userData.dyn=!0,H.add(lt);let F=lt=>[T(lt.z),T(lt.y)],G=Um({w:T(Fe-8),recessed:[F(s.glass.bottom),F(s.glass.top)],flush:[F(Vi),F(wn)]});H.add(G.quad);let Z=!1,gt=lt=>{Y.recessed.visible=lt,Y.flush.visible=!lt,G.place(lt?"recessed":"flush"),lt?Z&&Nt.position.set(0,0,0):Nt.position.set(0,T(.351*34),T(.936*34)),Z=!lt},V=o("rain"),Et=He(s.glass.bottom,s.glass.top,.5),K=Math.hypot(s.glass.top.y-s.glass.bottom.y,s.glass.top.z-s.glass.bottom.z),_t=[0,1,2].map(lt=>{let ct=new qt(new Te(T(Fe-14),T(K-12)),new le({map:um(50+lt),transparent:!0,opacity:0,blending:an,depthWrite:!1}));return ct.position.set(0,T(Et.y),T(Et.z-8-lt*2.4)),ct.rotation.x=r,ct.renderOrder=2,ct.visible=!1,ct.userData.dyn=!0,V.add(ct),ct}),ot=new le({color:"#000"});V.add(vt(Fe-10,9,13,0,447,96,i.plastic),vt(Fe-24,.9,8,0,442.2,96,ot,{cast:!1}));let Pt=(lt,ct,wt)=>{ot.color.set("#bfe0ff").multiplyScalar(.03+lt*2.4),_t.forEach((I,w)=>{I.visible=lt>.02,I.material.opacity=lt*(wt?w?0:.3:Math.max(0,Math.sin(ct*9-w*2.094))*.42)})},Ut=rd(),Nt=o("lensFrame"),Ht=Fe/2-11,[Wt,et]=Tn.travel,mt=Ut.at(Wt-16),Mt=Ut.at(et+12),It=new U(0,T(Mt.y-mt.y),T(Mt.z-mt.z));for(let lt of[-1,1]){let ct=_e(Tn.rod,Math.hypot(Mt.z-mt.z,Mt.y-mt.y),i.brass);ct.position.set(T(lt*Ht),T((mt.y+Mt.y)/2),T((mt.z+Mt.z)/2)),ct.quaternion.setFromUnitVectors(new U(0,1,0),It.clone().normalize()),Nt.add(ct);for(let wt of[Ut.at(Wt-12),Ut.at(et+8)]){let I=vt(13,8,12,0,0,0,i.plastic);I.position.set(T(lt*(Ht+4)),T(wt.y),T(wt.z)),I.rotation.x=Math.atan2(Ut.u.z,Ut.u.y),Nt.add(I)}}let xt=new ne;xt.userData.dyn=!0,Nt.add(xt);let te=_e(Tn.rail,Ht*2,i.brass);te.rotation.z=Math.PI/2,xt.add(te);for(let lt of[-1,1]){let ct=vt(13,20,13,lt*Ht,0,0,i.brass);ct.rotation.x=Math.atan2(Ut.u.z,Ut.u.y),xt.add(ct);let wt=_e(5.5,7,i.steel,14);wt.rotation.x=Math.PI/2,wt.position.set(T(lt*Ht),0,T(10)),xt.add(wt)}let it=new ne;it.userData.dyn=!0,xt.add(it),it.add(vt(46,12,12,0,0,0,i.brass));{let lt=new en,ct=44;for(let W=0;W<ct*2;W++){let st=T(W%2?7.5:7.1),J=W/ct*Math.PI;lt[W?"lineTo":"moveTo"](Math.cos(J)*st,Math.sin(J)*st)}lt.closePath();let wt=Ot(new Nn(lt,{depth:T(9),bevelSize:T(.6),bevelThickness:T(.6),bevelOffset:-T(.6),bevelSegments:2}),i.brass),I=_e(3.6,6,i.steel,18),w=_e(5.2,.6,i.steel,32);wt.position.z=T(10),I.rotation.x=w.rotation.x=Math.PI/2,I.position.z=T(8),w.position.z=T(19.8),it.add(wt,I,w)}let Tt=[-1,1].map(()=>{let lt=new ne,ct=_e(5.2,6,i.steel,28),wt=_e(4.8,1.6,i.rubber,28);return ct.rotation.z=wt.rotation.z=Math.PI/2,lt.add(ct,wt),lt.userData.dyn=!0,xt.add(lt),lt}),At=(lt,ct)=>{let wt=Math.min(lt,ct),I=Math.max(lt,ct);Tt[0].position.x=T(wt-23-5),Tt[0].children[1].position.x=T(3.6),Tt[1].position.x=T(I+23+5),Tt[1].children[1].position.x=T(-3.6)},Ct=Ia.d/2,B=new ne,Xt={};B.userData.dyn=!0,it.add(B),B.add(vt(5,Tn.hang-Ct-4,3.4,0,-(Tn.hang-Ct-4)/2,0,i.brass));{let lt=_e(3.4,9,i.steel,18);lt.rotation.z=Math.PI/2,B.add(lt)}let ht=_e(2,Ia.d+Ia.gap,i.brass);ht.rotation.z=Math.PI/2,ht.position.y=T(-(Tn.hang-Ct-4)),B.add(ht);for(let[lt,ct,wt,I,w]of[["plain",-1,1,"#cfd8e2",.035],["drive",1,2,"#78d8c0",.012]]){let W=new ne;W.position.set(T(ct*(Ia.d+Ia.gap)/2),T(-Tn.hang),0);let st=(lt==="plain"?i.steel:i.brass).clone();st.userData.night=.5,W.add(Ot(new vi(T(Ct+1.8),T(2.5),20,72),st));{let X=Ot(new vi(T(Ct-.2),T(.7),10,72),i.rubber);X.position.z=T(1.1),W.add(X)}let J=vt(32,10,2.4,0,Tn.hang-5,7.2,st),St=new qt(new Te(T(34),T(8.5)),new ge({color:"#150d08",roughness:.8,alphaMap:ad(lt==="plain"?"\u0639\u0627\u062F\u064A\u0629":"\u062F\u0631\u0627\u064A\u0641"),transparent:!0,depthWrite:!1}));St.position.set(0,T(Tn.hang-5.2),T(8.5)),St.renderOrder=14,W.add(J,St);let ut=new Fi(T(Ct),64),j=new qt(ut,new le({colorWrite:!1,depthWrite:!1,stencilWrite:!0,stencilRef:wt,stencilZPass:wu,side:Le}));j.renderOrder=10;let rt=new qt(ut,new le({color:I,transparent:!0,opacity:w,depthWrite:!1,side:Le}));rt.renderOrder=12;let Lt=new nn(T(150),48,10,0,Math.PI*2,0,Math.asin(Ct/150));Lt.rotateX(Math.PI/2),Lt.translate(0,0,-T(Math.sqrt(150**2-Ct**2)));let P=new qt(Lt,lt==="plain"?e("#ffffff",1):e("#63e6ae",.22));P.renderOrder=13,W.add(P),W.add(j,rt),W.userData.dyn=!0,B.add(W),Xt[lt]=W}gt(!0);let Kt=({rail:lt,angle:ct})=>{xt.position.set(0,T(lt.y),T(lt.z)),B.rotation.x=-ct},Rt=new ne;return Rt.userData.dyn=!0,Rt.visible=!1,n.add(Rt),Rt.add(vt(pr-30,hs-8,Ue-30,0,-hs/2+4,0,i.walnut),vt(pr,8,Ue,0,-hs+4,0,i.brass)),{group:n,sides:f,rain:_t,holder:it,lenses:Xt,aim:Kt,riser:Rt,reflection:G,setGlass:gt,setScene:v,setStops:At,setRain:Pt}}var Da=class i extends qt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=e.color!==void 0?new jt(e.color):new jt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||i.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new Sn,u=new U,d=new U,f=new U,g=new he,S=new U(0,0,-1),m=new Ce,p=new U,v=new U,E=new Ce,x=new he,b=new Ye(r,o,{samples:c,type:ze}),M=new Un({name:l.name!==void 0?l.name:"unspecified",uniforms:$c.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});M.uniforms.tDiffuse.value=b.texture,M.uniforms.color.value=s,M.uniforms.textureMatrix.value=x,this.material=M,this.onBeforeRender=function(_,y,R){let A=this.getReflectionCamera(R);if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(R.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),g.extractRotation(R.matrixWorld),S.set(0,0,-1),S.applyMatrix4(g),S.add(f),v.subVectors(d,S),v.reflect(u).negate(),v.add(d),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(u),A.lookAt(v),A.far=R.far,A.updateMatrixWorld(),A.projectionMatrix.copy(R.projectionMatrix),A.projectionMatrix.elements[8]*=-1,A.projectionMatrix.elements[12]*=-1,x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(A.projectionMatrix),x.multiply(A.matrixWorldInverse),x.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(A.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let N=A.projectionMatrix;A.isOrthographicCamera?(E.x=(Math.sign(m.x)+N.elements[8])/N.elements[0],E.y=(Math.sign(m.y)+N.elements[9])/N.elements[5],E.z=-R.far,E.w=1):(E.x=(Math.sign(m.x)+N.elements[8])/N.elements[0],E.y=(Math.sign(m.y)+N.elements[9])/N.elements[5],E.z=-1,E.w=(1+N.elements[10])/N.elements[14]),m.multiplyScalar(2/m.dot(E)),N.elements[2]=m.x,N.elements[6]=m.y,A.isOrthographicCamera?(N.elements[10]=m.z-a,N.elements[14]=m.w-1):(N.elements[10]=m.z+1-a,N.elements[14]=m.w),n.visible=!1;let O=_.getRenderTarget(),D=_.xr.enabled,k=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(b),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(y,A),_.xr.enabled=D,_.shadowMap.autoUpdate=k,_.setRenderTarget(O);let z=R.viewport;z!==void 0&&_.state.viewport(z),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()},this.getReflectionCamera=function(_){let y=this._reflectionCameras.get(_);return y===void 0&&(y=_.clone(),this._reflectionCameras.set(_,y)),y}}};Da.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var ps=Ze(),Li={L:ps.roadLen,z:(ps.roadBack.z+ps.roadFront.z)/2,y:(ps.roadBack.y+ps.roadFront.y)/2,tilt:Math.atan2(ps.roadFront.y-ps.roadBack.y,ps.roadFront.z-ps.roadBack.z)},zm=([i,t])=>[Li.z+i*Math.cos(Li.tilt)-t*Math.sin(Li.tilt),Li.y+t*Math.cos(Li.tilt)+i*Math.sin(Li.tilt)],zn=Li.L/2,Hm=oe.road.median/2,sM=Hm+oe.road.beltW,mo={belt:12,roller:11,beltT:1},Si=zn-mo.belt,Qt={front:[Si,-12],rear:[-Si,-12],lay:[Si,-32],film:[-zn-9,-8],cord:[zn+4.6,-4],spool:[zn-8.4,-52]},km=.5,go=i=>i*km,rM=([i,t],e,n)=>[i+e*Math.cos(n*Math.PI/180),t+e*Math.sin(n*Math.PI/180)];Qt.idler=(()=>{let i=go(32),t=10;return[Si-Math.sqrt(i*i-t*t),-22]})();Qt.motor=rM(Qt.lay,(go(32)+go(40))/2,216);var hh=[{id:"gRollerR",n:40,x:80.5,at:Qt.front,mate:"gLayR",spin:1},{id:"gLayR",n:40,x:80.5,at:Qt.lay,spin:-1},{id:"gRollerL",n:32,x:-80.5,at:Qt.front,mate:"gIdler",spin:-1},{id:"gIdler",n:32,x:-80.5,at:Qt.idler,mate:"gLayL",spin:1},{id:"gLayL",n:32,x:-80.5,at:Qt.lay,spin:-1},{id:"gMotor",n:40,x:-80.5,at:Qt.motor,mate:"gLayL",spin:32/40}],md=5,oM=i=>go(i)/2+km,un=(i,t,[e,n],s)=>({x0:i,x1:t,z:e,y:n,r:s}),Xe=(i,t,e,n,s,r)=>({x0:i,x1:t,poly:[[e,s],[n,s],[n,r],[e,r]]}),$n=i=>[i(1),i(-1)],Zn=(i,t,e)=>i>0?[t,e]:[-e,-t],ch=[[-126,-1],[120,-1],[120,-14],[112,-60],[60,-60],[20,-37],[-126,-37]],[VE,WE]=Qt.motor,aM=[[68,-57],[96,-57],[96,-28.8],[68,-28.8]],Gm=[{id:"plates",name:"\u0644\u0648\u062D\u0627 \u0627\u0644\u0647\u064A\u0643\u0644 \u0627\u0644\u062C\u0627\u0646\u0628\u064A\u0627\u0646",qty:2,spec:"\u0623\u0644\u0645\u0646\u064A\u0648\u0645 3 \u0645\u0645\u060C \u0642\u0635 \u0644\u064A\u0632\u0631",mat:"alu",frame:"deck",solids:$n(i=>{let[t,e]=Zn(i,85,88);return{x0:t,x1:e,poly:ch}})},{id:"center",name:"\u0627\u0644\u0644\u0648\u062D \u0627\u0644\u0623\u0648\u0633\u0637",qty:1,spec:"\u0623\u0644\u0645\u0646\u064A\u0648\u0645 3 \u0645\u0645\u060C \u0642\u0635 \u0644\u064A\u0632\u0631",mat:"alu",frame:"deck",solids:[{x0:-1.5,x1:1.5,poly:ch}]},{id:"spacers",name:"\u0623\u0639\u0645\u062F\u0629 \u0631\u0628\u0637 \u0627\u0644\u0647\u064A\u0643\u0644",qty:6,spec:"\u0623\u0644\u0645\u0646\u064A\u0648\u0645 \u0642\u0637\u0631 8 \xD7 83.5 \u0645\u0645\u060C \u0633\u0646 M4 \u062F\u0627\u062E\u0644\u064A",mat:"alu",frame:"deck",solids:[[-95,-30.5],[-15,-31],[60,-50]].flatMap(i=>[un(1.5,85,i,4),un(-85,-1.5,i,4)]),touch:["plates","center"]},{id:"belts",name:"\u0633\u064A\u0631 \u0627\u0644\u0637\u0631\u064A\u0642",qty:2,spec:`\u0639\u0631\u0636 ${oe.road.beltW} \xD7 \u0633\u0645\u0643 1 \u0645\u0645\u060C \u062D\u0644\u0642\u0629 \u0645\u063A\u0644\u0642\u0629 ${Math.round(4*Si+2*Math.PI*(mo.belt-.5))} \u0645\u0645`,mat:"belt",frame:"deck",solids:$n(i=>[Zn(i,Hm,sM)]).flat().flatMap(([i,t])=>[Xe(i,t,-Si,Si,-1,0),Xe(i,t,-Si,Si,-24,-23)]),touch:["rollers"]},{id:"rollers",name:"\u0627\u0644\u0628\u0643\u0631\u0627\u062A",qty:4,spec:"\u0642\u0637\u0631 22 \xD7 73 \u0645\u0645\u060C \u0623\u0644\u0645\u0646\u064A\u0648\u0645 \u0628\u063A\u0644\u0627\u0641 \u0645\u0637\u0627\u0637\u064A",mat:"roller",frame:"deck",solids:[Qt.front,Qt.rear].flatMap(i=>$n(t=>{let[e,n]=Zn(t,4,77);return un(e,n,i,mo.roller)})),touch:["belts","fixed","gears","bearings"]},{id:"bearings",name:"\u0645\u062D\u0627\u0645\u0644 \u0627\u0644\u0628\u0643\u0631\u0627\u062A",qty:8,spec:"625ZZ\u060C 5 \xD7 16 \xD7 5 \u0645\u0645",mat:"bearing",buy:!0,frame:"deck",solids:[Qt.front,Qt.rear].flatMap(i=>$n(t=>[[4,9],[72,77]].map(([e,n])=>{let[s,r]=Zn(t,e,n);return un(s,r,i,8)})).flat()),touch:["rollers","fixed"]},{id:"fixed",name:"\u0645\u062D\u0648\u0631\u0627 \u0627\u0644\u0628\u0643\u0631\u0627\u062A \u0627\u0644\u062B\u0627\u0628\u062A\u0627\u0646",qty:2,spec:"\u0641\u0648\u0644\u0627\u0630 \u0642\u0637\u0631 5 \xD7 182 \u0645\u0645",mat:"steel",frame:"deck",solids:[Qt.front,Qt.rear].map(i=>un(-91,91,i,2.5)),touch:["rollers","bearings","plates","center","gears","tension"]},{id:"lay",name:"\u0645\u062D\u0648\u0631 \u0646\u0642\u0644 \u0627\u0644\u062D\u0631\u0643\u0629",qty:1,spec:"\u0641\u0648\u0644\u0627\u0630 \u0642\u0637\u0631 5 \xD7 182 \u0645\u0645",mat:"steel",frame:"deck",solids:[un(-91,91,Qt.lay,2.5)],touch:["plates","center","gears","layBearings"]},{id:"layBearings",name:"\u0645\u062D\u0627\u0645\u0644 \u0645\u062D\u0648\u0631 \u0627\u0644\u0646\u0642\u0644",qty:2,spec:"MF105ZZ \u0628\u0634\u0641\u0629\u060C 5 \xD7 10 \xD7 4 \u0645\u0645",mat:"bearing",buy:!0,frame:"deck",solids:$n(i=>{let[t,e]=Zn(i,84.8,88.8);return un(t,e,Qt.lay,5)}),touch:["plates","lay"]},{id:"gears",name:"\u062A\u0631\u0648\u0633 \u0646\u0642\u0644 \u0627\u0644\u062D\u0631\u0643\u0629",qty:6,spec:"\u0623\u0633\u064A\u062A\u0627\u0644 (POM) \u0645\u0648\u062F\u064A\u0648\u0644 0.5: \u062B\u0644\u0627\u062B\u0629 40 \u0633\u0646\u064B\u0627 \u0648\u062B\u0644\u0627\u062B\u0629 32 \u0633\u0646\u064B\u0627\u060C \u0639\u0631\u0636 5 \u0645\u0645",mat:"pom",frame:"deck",solids:hh.map(i=>un(i.x-2.5,i.x+2.5,i.at,oM(i.n))),touch:["gears","fixed","lay","idlerPin","motorShaft"]},{id:"idlerPin",name:"\u0645\u0633\u0645\u0627\u0631 \u0627\u0644\u062A\u0631\u0633 \u0627\u0644\u0648\u0633\u064A\u0637",qty:1,spec:"\u0641\u0648\u0644\u0627\u0630 \u0642\u0637\u0631 3 \xD7 10 \u0645\u0645",mat:"steel",frame:"deck",solids:[un(-88,-78,Qt.idler,1.5)],touch:["gears","plates"]},{id:"motor",name:"\u0645\u062D\u0631\u0643 \u0627\u0644\u0633\u064A\u0631\u064A\u0646",qty:1,spec:"\u0645\u062D\u0631\u0643 \u0645\u0633\u0646\u0646 \u0642\u0637\u0631 25 \u0645\u0645\u060C 12 \u0641\u0648\u0644\u062A\u060C \u0646\u062D\u0648 100 \u062F\u0648\u0631\u0629/\u062F\u0642\u064A\u0642\u0629",mat:"motor",buy:!0,frame:"deck",solids:[un(-75,-23,Qt.motor,12.5)],touch:["motorShaft","bracket"]},{id:"motorShaft",name:"\u0639\u0645\u0648\u062F \u0627\u0644\u0645\u062D\u0631\u0643",qty:0,mat:"steel",frame:"deck",solids:[un(-83,-75,Qt.motor,2)],touch:["gears","motor","bracket"]},{id:"bracket",name:"\u062D\u0627\u0645\u0644 \u0627\u0644\u0645\u062D\u0631\u0643",qty:1,spec:"\u0623\u0644\u0645\u0646\u064A\u0648\u0645 2 \u0645\u0645 \u0645\u0639 \u0639\u0645\u0648\u062F\u064A \u062A\u062B\u0628\u064A\u062A",mat:"alu",frame:"deck",solids:[{x0:-77,x1:-75,poly:aM},un(-85,-77,[72,-33],2.5),un(-85,-77,[72,-53],2.5)],touch:["motor","motorShaft","plates"]},{id:"beds",name:"\u0633\u0637\u062D \u0633\u0646\u062F \u0627\u0644\u0633\u064A\u0631",qty:2,spec:"\u0628\u0644\u0627\u0633\u062A\u064A\u0643 \u0645\u0646\u062E\u0641\u0636 \u0627\u0644\u0627\u062D\u062A\u0643\u0627\u0643 1.5 \u0645\u0645",mat:"bed",frame:"deck",solids:$n(i=>{let[t,e]=Zn(i,5,75);return Xe(t,e,-86,86,-2.7,-1.1)}).concat($n(i=>[-40,40].map(t=>{let[e,n]=Zn(i,1.5,85);return Xe(e,n,t-5,t+5,-2.7,-1.2)})).flat()),touch:["plates","center","beds"]},{id:"tension",name:"\u0634\u062F\u0651\u0627\u062F\u0627\u062A \u0627\u0644\u0633\u064A\u0631",qty:2,spec:"\u0643\u062A\u0644\u0629 \u0623\u0644\u0645\u0646\u064A\u0648\u0645 \u0648\u0645\u0633\u0645\u0627\u0631 M3 \u064A\u064F\u0636\u0628\u0637 \u0645\u0646 \u0627\u0644\u062E\u0644\u0641",mat:"alu",frame:"deck",solids:$n(i=>{let[t,e]=Zn(i,88,95);return Xe(t,e,-Si-8,-Si+8,-18,-6)}).concat($n(i=>{let[t,e]=Zn(i,90,93);return Xe(t,e,-125,-Si-8,-13.5,-10.5)})),touch:["fixed","plates","tension"]},{id:"filmRoller",name:"\u0628\u0643\u0631\u0629 \u063A\u0634\u0627\u0621 \u0627\u0644\u0645\u0637\u0631",qty:1,spec:"\u0642\u0637\u0631 10 \u0645\u0645 \u0628\u0646\u0627\u0628\u0636 \u0625\u0631\u062C\u0627\u0639",mat:"film",frame:"deck",solids:[un(1.5,85,Qt.film,5),un(-85,-1.5,Qt.film,5)],touch:["plates","center"]},{id:"cordShaft",name:"\u0645\u062D\u0648\u0631 \u0628\u0643\u0631\u0627\u062A \u062E\u064A\u0637 \u0627\u0644\u0633\u062D\u0628",qty:1,spec:"\u0641\u0648\u0644\u0627\u0630 \u0642\u0637\u0631 3 \u0645\u0645 \u0645\u0639 4 \u0628\u0643\u0631\u0627\u062A \u0642\u0637\u0631 6 \u0645\u0645",mat:"steel",frame:"deck",solids:[un(-85,85,Qt.cord,1.5),...[-73.5,-6.5,6.5,73.5].map(i=>un(i-1.5,i+1.5,Qt.cord,3))],touch:["plates","center","cordShaft"]},{id:"spool",name:"\u0645\u062D\u0648\u0631 \u0644\u0641 \u062E\u064A\u0637 \u0627\u0644\u063A\u0634\u0627\u0621",qty:1,spec:"\u0641\u0648\u0644\u0627\u0630 \u0642\u0637\u0631 4 \u0645\u0645 \u0645\u0639 4 \u0628\u0643\u0631\u0627\u062A \u0644\u0641",mat:"steel",frame:"deck",solids:[un(-85,61,Qt.spool,2),...[-73.5,-6.5,6.5,57].map(i=>un(i-2,i+2,Qt.spool,4))],touch:["plates","center","spool","filmMotor"]},{id:"filmMotor",name:"\u0645\u062D\u0631\u0643 \u0627\u0644\u063A\u0634\u0627\u0621",qty:1,spec:"N20 \u0645\u0633\u0646\u0646\u060C 12 \u0641\u0648\u0644\u062A",mat:"motor",buy:!0,frame:"deck",solids:[Xe(61,85,Qt.spool[0]-6,Qt.spool[0]+6,Qt.spool[1]-5,Qt.spool[1]+5)],touch:["spool","plates"]},{id:"median",name:"\u0627\u0644\u062C\u0632\u064A\u0631\u0629 \u0627\u0644\u0648\u0633\u0637\u0649",qty:1,spec:"\u0639\u0631\u0636 8 \u0645\u0645\u060C \u062A\u062D\u0645\u0644 \u0623\u0630\u0631\u0639 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A \u0648\u0623\u0633\u0644\u0627\u0643\u0647\u0627",mat:"none",frame:"deck",solids:[Xe(-4,4,-zn,zn,-.5,4.5)],touch:["center"]},{id:"decks",name:"\u0644\u0648\u062D\u0627 \u0627\u0644\u0645\u062F\u064A\u0646\u0629",qty:2,spec:"\u0631\u0635\u064A\u0641 \u0648\u0645\u0628\u0627\u0646\u064D \u0648\u0623\u0639\u0645\u062F\u0629 \u0639\u0644\u0649 \u0644\u0648\u062D \u0648\u0627\u062D\u062F \u064A\u064F\u0631\u0641\u0639 \u0644\u0644\u0635\u064A\u0627\u0646\u0629",mat:"none",frame:"deck",solids:$n(i=>{let[t,e]=Zn(i,76.2,205);return Xe(t,e,-zn,zn,-.6,3.8)})},{id:"cover",name:"\u0627\u0644\u063A\u0637\u0627\u0621 \u0627\u0644\u0623\u0645\u0627\u0645\u064A \u0644\u0644\u0622\u0644\u064A\u0629",qty:1,spec:"\u0623\u0644\u0645\u0646\u064A\u0648\u0645 \u0623\u0633\u0648\u062F \u0645\u0637\u0641\u064A 1 \u0645\u0645\u060C \u064A\u062E\u0641\u064A \u0627\u0644\u0628\u0643\u0631\u0627\u062A \u0648\u0627\u0644\u0635\u064A\u0646\u064A\u0629 \u0639\u0646 \u0627\u0644\u0639\u0645\u064A\u0644",mat:"black",frame:"deck",solids:[Xe(-89,89,zn+.2,zn+8.6,1.6,2.6),Xe(-89,89,zn+7.7,zn+8.6,-14,1.6),...$n(i=>{let[t,e]=Zn(i,89,205);return Xe(t,e,zn+.2,zn+1.2,-45,3.8)})],touch:["cover"],kind:"scene"},{id:"rearCover",name:"\u063A\u0637\u0627\u0621\u0627 \u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0637\u0631\u064A\u0642",qty:2,spec:"\u0623\u0644\u0645\u0646\u064A\u0648\u0645 \u0623\u0633\u0648\u062F \u0645\u0637\u0641\u064A 1 \u0645\u0645\u060C \u064A\u0645\u0631 \u0627\u0644\u063A\u0634\u0627\u0621 \u0645\u0646 \u062A\u062D\u062A\u0647\u0645\u0627",mat:"black",frame:"deck",solids:$n(i=>{let[t,e]=Zn(i,4.2,76);return Xe(t,e,-zn-.9,-zn+6,1.4,2.2)}),kind:"scene"},{id:"ledges",name:"\u0632\u0627\u0648\u064A\u062A\u0627 \u0633\u0646\u062F \u0644\u0648\u062D\u064A \u0627\u0644\u0645\u062F\u064A\u0646\u0629",kind:"shell",qty:2,spec:"\u0623\u0644\u0645\u0646\u064A\u0648\u0645 10 \xD7 8 \u0645\u0645",mat:"alu",frame:"deck",solids:$n(i=>{let[t,e]=Zn(i,197,205);return Xe(t,e,-105,100,-9,-.8)})},{id:"tray",name:"\u0635\u064A\u0646\u064A\u0629 \u0627\u0644\u0648\u062D\u062F\u0629",qty:1,spec:"\u0623\u0644\u0645\u0646\u064A\u0648\u0645 2 \u0645\u0645\u060C 400 \xD7 239 \u0645\u0645",mat:"alu",frame:"box",solids:[Xe(-200,200,-205,34,22,24)]},{id:"rails",name:"\u0645\u062C\u0631\u064A\u0627 \u0627\u0644\u0635\u064A\u0646\u064A\u0629",qty:2,spec:"\u0623\u0644\u0645\u0646\u064A\u0648\u0645\u060C \u0645\u062B\u0628\u062A\u0627\u0646 \u0639\u0644\u0649 \u0627\u0644\u0642\u0627\u0639\u062F\u0629",mat:"steel",frame:"box",solids:$n(i=>{let[t,e]=Zn(i,200.5,206);return Xe(t,e,-205,34,13,30)})},{id:"legs",name:"\u0642\u0648\u0627\u0626\u0645 \u0627\u0644\u0647\u064A\u0643\u0644 \u0628\u0639\u0648\u0627\u0632\u0644 \u0645\u0637\u0627\u0637",qty:4,spec:"\u0645\u0637\u0627\u0637 M4 \u0642\u0637\u0631 9 \u0645\u0645 \u0644\u062A\u0642\u0644\u064A\u0644 \u0627\u0644\u0635\u0648\u062A \u0648\u0627\u0644\u0627\u0647\u062A\u0632\u0627\u0632",mat:"rubber",frame:"box",solids:$n(i=>[[-150,60],[-8,56.5]].map(([t,e])=>{let[n,s]=Zn(i,82,91);return Xe(n,s,t-4.5,t+4.5,24,e)})).flat(),touch:["plates","tray"]},{id:"psu",name:"\u0645\u0632\u0648\u062F \u0627\u0644\u0637\u0627\u0642\u0629",qty:1,spec:"LRS-35-12\u060C \u062E\u0631\u062C 12 \u0641\u0648\u0644\u062A 35 \u0648\u0627\u0637",mat:"psu",buy:!0,frame:"box",solids:[Xe(-198,-99,-186,-104,24,54)]},{id:"pcb",name:"\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645",qty:1,spec:"\u0645\u062A\u062D\u0643\u0645 \u0648\u0645\u0634\u063A\u0651\u0644 \u0645\u062D\u0631\u0643\u064A\u0646 \u06488 \u0642\u0646\u0648\u0627\u062A LED \u0628\u062A\u0639\u062A\u064A\u0645 PWM \u0644\u0627 \u064A\u0642\u0644 \u0639\u0646 2 \u0643\u064A\u0644\u0648\u0647\u0631\u062A\u0632\u060C \u0648\u0645\u062F\u062E\u0644 \u0644\u062D\u0633\u0627\u0633 \u0627\u0644\u0636\u0648\u0621",mat:"pcb",frame:"box",solids:[Xe(102,190,-176,-106,30,32),Xe(112,136,-160,-136,32,36),Xe(150,180,-170,-156,32,44)],touch:["pcb"]},{id:"fan",name:"\u0645\u0631\u0648\u062D\u0629 \u0647\u0627\u062F\u0626\u0629",kind:"shell",qty:1,spec:"40 \xD7 40 \xD7 10 \u0645\u0645\u060C 12 \u0641\u0648\u0644\u062A",mat:"fan",buy:!0,frame:"box",solids:[Xe(110,150,-210.5,-200.5,42,82)]},{id:"inlet",name:"\u0645\u062F\u062E\u0644 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621",kind:"shell",qty:1,spec:"IEC C14 \u0628\u0645\u0641\u062A\u0627\u062D \u0648\u0641\u064A\u0648\u0632",mat:"rubber",buy:!0,frame:"box",solids:[Xe(-160,-112,-210.5,-188,56,83)]}],Bm={beltSpeed:.16,rollerRpm:.16/(2*Math.PI*mo.belt/1e3)*60};Bm.motorRpm=Bm.rollerRpm*32/40;var dn=i=>new ge({roughness:.9,...i}),Na=(i,t)=>new pt(T(i),T(t));function Vm(i,t){let e=Mm(),n=.024,s=M=>{let _=M.clone();return _.repeat.setScalar(1/n),_},r=(M,_,y)=>{let R=dn({map:s(Sm(M,_,y)),normalMap:s(e),roughness:.88});return R.normalScale.setScalar(1.25),R.userData.metric=!0,R},o={red:r(["#8c3524","#7c2c1e","#9b4230","#6f281d","#a24a34"],"#b9ab99",11),buff:r(["#b98a5c","#a87a4e","#c79a6b","#9a6e47","#bf8f5f"],"#d3c6b0",12),brown:r(["#5c3a2b","#4d3025","#6b4534","#442a21","#734c38"],"#9c9084",13),cream:r(["#cdbfa6","#c2b297","#d8ccb6","#b8a88d","#cfc2aa"],"#a3967f",14)},a=dd(5,1.6);a.repeat.set(4,4);let l=dn({color:"#cfc4b0",roughness:.82}),c=dn({color:"#e9e4d8",roughness:.55}),h=dn({color:"#1f3b30",roughness:.5}),u=dn({color:"#17191b",roughness:.5,metalness:.3}),d=dn({color:"#6f6a62",normalMap:a}),f=dn({color:"#c6c8c4",roughness:.6}),g=dn({color:"#6a3f24",roughness:.7}),S={map:hd(!1),emissiveMap:hd(!0),emissive:"#fff",emissiveIntensity:0,roughness:.22},m=dn(S),p=[m],v=[["\u0645\u062E\u0628\u0632","#6d2418","#ffe9c9"],["\u0635\u064A\u062F\u0644\u064A\u0629","#0f5b3d","#eafff4"],["\u0642\u0647\u0648\u0629","#2f1e16","#f5c987"],["\u0628\u0635\u0631\u064A\u0627\u062A","#1d3f63","#eaf4ff"],["\u0645\u0637\u0639\u0645","#7c1a26","#fff0d9"],["\u0645\u0643\u062A\u0628\u0629","#26443f","#f2f4d8"]],E=[[-1,-84,40,5,"buff",c],[-1,-14,40,3,"red",c],[-1,60,40,1,"brown",h],[1,-84,40,4,"red",h],[1,-14,40,3,"cream",u],[1,60,40,1,"buff",u]],x=Yn(77),b=(M,_,y,R,A,L)=>{let N=new Te(T(M),T(_)),O=N.attributes.uv;for(let D=0;D<4;D++)O.setXY(D,O.getX(D)?A:y,O.getY(D)?L:R);return N};return E.forEach(([M,_,y,R,A,L],N)=>{let O=new ne,D=o[A],k=16*(R+1)+4,z=72,H=k/2;i[M].add(O),O.position.set(T(M*(t+46+z/2)),T(k/2+3),T(_)),O.rotation.y=-M*.3,O.add(vt(z,k,y,0,0,0,D),vt(z+1.4,3,y+1.4,0,-k/2+1.5,0,l));let tt=(Pt,Ut,Nt,Ht,Wt)=>{let et=new ne;et.rotation.y=Pt,et.position.set(Math.sin(Pt)*T(Ut),0,Math.cos(Pt)*T(Ut)),O.add(et);for(let mt=1;mt<=R;mt++)for(let Mt=0;Mt<Ht;Mt++){let It=(Mt+.5-Ht/2)*(Nt-6)/Ht,xt=H-16*mt+6.4,te=x()*8|0,it=te%4/4,Tt=te>>2?0:.5,At=8.6,Ct=10.4,B=Ot(b(At,Ct,it+.004,Tt+.006,it+.246,Tt+.494),m,{cast:!1});B.position.set(T(It),T(xt),T(.12)),et.add(B);for(let Xt of[-1,1])et.add(vt(.8,Ct+1.2,1.1,It+Xt*(At/2+.1),xt,.3,L),vt(At+1.6,.8,1.1,It,xt+Xt*(Ct/2+.2),.3,L));if(et.add(vt(.45,Ct,.5,It,xt,.3,L),vt(At,.45,.5,It,xt+1.6,.3,L),vt(At+3.4,1.1,2.2,It,xt-Ct/2-1,.8,l),vt(At+3.2,1.7,1.2,It,xt+Ct/2+1.4,.4,l)),Wt&&A==="cream"&&Mt%3&&mt<R+1){let Xt=xt-Ct/2-1.4;et.add(vt(At+5,.9,6,It,Xt,3,l),vt(At+5,.4,.4,It,Xt+4.6,5.7,u));for(let ht=0;ht<=8;ht++)et.add(vt(.28,4.4,.28,It-(At+5)/2+ht*(At+5)/8,Xt+2.4,5.7,u))}else Wt&&x()>.72&&et.add(vt(5,3.2,2.6,It,xt-Ct/2-3.4,1.5,f))}for(let mt=1;mt<R;mt++)et.add(vt(Nt+1,.9,1,0,H-16*mt-2.2,.3,A==="red"?l:D));et.add(vt(Nt+3,1.6,3.4,0,H-.6,.8,l));for(let mt=-Nt/2+2;mt<Nt/2;mt+=3.2)et.add(vt(1.3,1.5,1.8,mt,H-2.1,.7,l))};tt(0,y/2,z,4,!0),tt(-M*Math.PI/2,z/2,y,2,!1);let Y={name:v[N][0],bg:v[N][1],fg:v[N][2]},F=dn({map:ud(Y,90+N,!1),emissiveMap:ud(Y,90+N,!0),emissive:"#fff",emissiveIntensity:0,roughness:.4}),G=y/2;p.push(F);let Z=Ot(b(62,11.4,0,0,1,.665),F,{cast:!1}),gt=Ot(b(64,6.6,0,.67,1,1),F,{cast:!1}),V=vt(66,7.6,2.6,0,-k/2+18.4,G+1.1,dn({color:Y.bg,roughness:.5}));Z.position.set(0,T(-k/2+8.6),T(G+.15)),gt.position.set(0,T(-k/2+18.4),T(G+2.5)),O.add(Z,gt,V);for(let Pt of[-32,-11.5,8,32])O.add(vt(1.6,12,1.8,Pt,-k/2+8.6,G+.7,L));O.add(vt(64,1,1.6,0,-k/2+3.2,G+.7,L),vt(9,.9,1.2,-1.8,-k/2+3.6,G+2,l),vt(.5,2.6,1,4.6,-k/2+8.4,G+1.4,u));let Et=vt(64,.6,8,0,0,0,dn({map:bm(Y.bg,"#e8dfcc"),roughness:.95}));Et.position.set(0,T(-k/2+13),T(G+4.4)),Et.rotation.x=.42,O.add(Et);let K=vt(64,1.9,.5,0,-k/2+10.5,G+8,Et.material);O.add(K),O.add(vt(z-2,.6,y-2,0,H+.3,0,d));for(let Pt of[-1,1])O.add(vt(z,4.4,1.8,0,H+2.2,Pt*(y/2-.9),D),vt(1.8,4.4,y,Pt*(z/2-.9),H+2.2,0,D),vt(z+1.4,.9,2.8,0,H+4.8,Pt*(y/2-.9),l),vt(2.8,.9,y+1.4,Pt*(z/2-.9),H+4.8,0,l));O.add(vt(15,11,13,-M*-20,H+5.5,-8,D),vt(16.4,.9,14.4,-M*-20,H+11.2,-8,l),vt(5,8,.5,-M*-20,H+4.2,-1.3,g));for(let Pt=0;Pt<2;Pt++){let Ut=-8+Pt*10,Nt=_e(1.9,.5,u,20);Nt.position.set(T(Ut),T(H+5.1),T(4)),O.add(vt(7,4.4,5,Ut,H+2.8,4,f),Nt)}let _t=Ot(new Xn([[0,8.6],[1.2,8.6],[1.4,7.8],[3.6,7.2],[3.9,6.4],[3.7,5.8],[3.9,5.2],[3.7,4.4],[3.9,3.6],[3.7,2.8],[3.9,2],[3.8,.4],[0,.4]].map(([Pt,Ut])=>Na(Pt,Ut)),28),c);_t.position.set(T(-M*24),T(H+1.6),T(-6)),O.add(_t);let ot=Ot(new nn(T(3.4),20,8,0,6.3,0,.75).translate(0,T(-3.4),0),c);ot.material=ot.material.clone(),ot.material.side=Le,ot.position.set(T(10),T(H+7),T(-12)),ot.rotation.set(-1,.5,0),O.add(ot,vt(.6,6,.6,10,H+3.4,-12,u))}),p}function Wm(i,t){let e=[],n=[],s=new U,r=(x,b,M)=>{s.crossVectors(b.clone().sub(x),M.clone().sub(x)).normalize(),s.y<0&&s.negate();for(let _ of[x,b,M])e.push(_.x,_.y,_.z),n.push(s.x,s.y,s.z)},o=x=>new U(0,T(Math.sin(x*2.1)*7.5-x*x*10),T(x*19)),a=new U(1,0,0);for(let x=1;x<=20;x++){let b=x/21,M=o(b-.022),_=o(b+.022),y=5.6*Math.sin(Math.min(1,b*1.25+.12)*Math.PI)**.7+.5;for(let R of[-1,1]){let A=o(b).addScaledVector(a,R*T(y));A.z+=T(y*.55),A.y-=T(y*.42),r(M,_,A)}}for(let x=0;x<10;x++){let b=o(x/10),M=o((x+1)/10),_=T(.32*(1-x/11));r(b.clone().addScaledVector(a,_),b.clone().addScaledVector(a,-_),M)}let l=new Se;l.setAttribute("position",new Jt(e,3)),l.setAttribute("normal",new Jt(n,3)),l.setAttribute("uv",new Jt(new Float32Array(e.length/3*2),2));let c=[dn({color:"#3f6231",side:Le,roughness:.7}),dn({color:"#55783a",side:Le,roughness:.7})],h=dn({color:"#6d5138"}),u=dd(9,3),d=dn({color:"#3d5a2c",normalMap:u});u.repeat.set(3,3);let f=[];for(let x=0;x<=17;x++){let b=x*2,M=1.9-x*.045;f.push(Na(M,b),Na(M*.78,b+1.5))}let g=new Xn(f,14),S=Yn(31),m=x=>{let b=new ia(T(x),4),M=b.attributes.position;for(let _=0;_<M.count;_++){let y=M.getX(_)*1e3,R=M.getY(_)*1e3,A=M.getZ(_)*1e3,L=1+.13*Math.sin(y*2.7+A)*Math.sin(R*3.1)+.09*Math.sin(A*5.3+R*4.1+y);M.setXYZ(_,M.getX(_)*L,M.getY(_)*L*.8,M.getZ(_)*L)}return b.computeVertexNormals(),b},p=dn({color:"#b9ad99"}),v=dn({color:"#7a4d2c",roughness:.65}),E=dn({color:"#1c2420",roughness:.45,metalness:.4});for(let x of[-1,1])for(let b of[-46,24,94]){let M=i[x],_=x*(t+18),y=Ot(g,h);y.position.set(T(_),T(3.4),T(b)),y.rotation.z=x*.03,M.add(y);for(let N=0;N<15;N++){let O=Ot(l,c[N%2]),D=N>=9;O.position.set(T(_-x*1),T(37),T(b)),O.rotation.set(D?.62:-.12-N%3*.12,N*2.399+b,0,"YXZ"),O.scale.setScalar(D?.82:1),M.add(O)}M.add(vt(9,2.6,9,_,4.6,b,p));for(let N=0;N<4;N++){let O=Ot(m(1.9+S()*.7),d);O.position.set(T(_+(N%2?2.4:-2.4)),T(6.4),T(b+(N>1?2.4:-2.4))),M.add(O)}let R=x*(t+15),A=b+17;for(let N=0;N<3;N++)M.add(vt(1.3,.5,13,R+x*(N*1.6),7.4,A,v));for(let N=0;N<2;N++)M.add(vt(.5,1.3,13,R+x*4.4,9+N*1.8,A,v));for(let N of[-5,5])M.add(vt(4.6,3.4,.5,R+x*1.8,5.2,A+N,E),vt(.5,5,.5,R+x*4.8,8.8,A+N,E));let L=Ot(new Xn([[0,0],[1.4,0],[1.7,5],[1.9,5.2],[1.5,5.6],[0,5]].map(([N,O])=>Na(N,O)),18),E);L.position.set(T(R+x),T(3.5),T(A+10)),M.add(L);for(let N=-1;N<=1;N++){let O=Ot(new Xn([[.9,0],[.8,4.6],[1.05,5],[.8,5.8],[0,6.2]].map(([D,k])=>Na(D,k)),14),E);O.position.set(T(x*(t+5)),T(3.4),T(b+4+N*8)),M.add(O)}}}var gd=i=>new en(i.map(([t,e])=>new pt(-t,e))),lM={sedan:{glass:[[12.5,9.6],[8,12.2],[3,14.2],[-3,14.8],[-9,14.4],[-15,12.4],[-20,10]],roof:[[4,13.9],[-3,14.6],[-10,14.2],[-10,14.7],[-3,15.2],[4,14.4]],posts:[[[-2.6,9.8],[-3.4,9.8],[-3.4,14.4],[-2.6,14.4]],[[-12,9.8],[-20,9.9],[-12.4,13.6],[-10.6,14.2]],[[12.6,9.7],[11.8,9.7],[2.8,14.3],[4,14.3]]],lean:.2,doors:[7.6,-3,-12.4]},suv:{glass:[[12,9.6],[7.5,13.6],[4.5,16],[-4,16.6],[-20,16.2],[-23.4,10]],roof:[[5.6,15.5],[-4,16.4],[-21.4,16],[-21.8,16.9],[-4,17.4],[5,16.2]],posts:[[[-2.4,9.8],[-3.6,9.8],[-3.6,16.2],[-2.4,16.2]],[[-12.4,9.8],[-13.8,9.8],[-13.8,16.2],[-12.4,16.2]],[[-21,9.8],[-24,9.8],[-21.6,16.2],[-19.6,16.2]],[[12.4,9.7],[11.2,9.7],[4,16],[5.6,16]]],lean:.11,doors:[7.6,-3,-13],rack:!0}};function Xm(i,{kind:t="sedan",paint:e,taxi:n=!1}){let s=lM[t],r=new ne,o=i.env,a=(x,b,M,_=0)=>{let y=new Nn(x,{depth:b-M*2,bevelSize:M,bevelThickness:M,bevelOffset:-M,bevelSegments:5,curveSegments:18,steps:10});y.rotateY(Math.PI/2),y.translate(_-b/2+M,0,0);let R=y.attributes.position;for(let A=0;A<R.count;A++){let L=R.getY(A),N=Math.abs(R.getZ(A)),O=Math.max(0,(N-15)/11),D=Math.max(0,(L-9.8)/5),k=R.getX(A)/10.4;R.setXYZ(A,R.getX(A)*(1-.17*O*O)*(1-s.lean*D),L-k*k*1.1*Math.min(1,Math.max(0,(L-5.5)/3)),R.getZ(A)-Math.sign(R.getZ(A))*k*k*1.9*Math.min(1,Math.max(0,(N-18)/6)))}return y.scale(.001,.001,.001),im(y,.62)},l=new ss({color:e,metalness:0,roughness:.38,clearcoat:1,clearcoatRoughness:.035,envMap:o,envMapIntensity:.75}),c=new ge({color:"#0b1013",metalness:.1,roughness:.05,envMap:o,envMapIntensity:.75}),h=new ge({color:"#0d0e10",roughness:.6}),u=new ge({color:"#dfe3e6",metalness:1,roughness:.13,envMap:o,envMapIntensity:1}),d=new ge({color:"#6e7276",metalness:.9,roughness:.5,envMap:o,envMapIntensity:.6}),f=new en,g=x=>{f.lineTo(-x+4.8,3),f.absarc(-x,3.9,4.8,-.19,Math.PI+.19,!1)};f.moveTo(26,4.2),f.lineTo(25.4,3),g(-15.8),g(15.8),f.lineTo(-25.2,3),f.quadraticCurveTo(-26.4,4.4,-26.1,6.6),f.quadraticCurveTo(-25.6,8.2,-22,8.8),f.quadraticCurveTo(-16,9.7,-11,10),f.lineTo(18,10.5),f.quadraticCurveTo(24,10.5,25.6,9.6),f.quadraticCurveTo(26.5,7,26,4.2),r.add(Ot(a(f,20.8,1.5),l),Ot(a(gd(s.glass),18.2,.9),c),Ot(a(gd(s.roof),17.4,.25),l),vt(17,1.2,44,0,2.7,0,d));for(let x of[-1,1]){for(let b of s.posts)r.add(Ot(a(gd(b),.5,.1,x*9),l));r.add(vt(1.9,1.2,.9,x*10.6,10.6,8.2,l),vt(.3,.45,40,x*10.46,6.2,0,u,{cast:!1}));for(let b of s.doors)r.add(vt(.12,5.6,.22,x*10.42,6.9,b,h,{cast:!1}));for(let b of[-1.2,-10.6])r.add(vt(.4,.5,2.2,x*10.45,8.7,b,u,{cast:!1}));if(s.rack){r.add(vt(.5,.5,20,x*6.6,18.2,-9,u));for(let b of[-17,-1])r.add(vt(.5,1.2,.6,x*6.6,17.6,b,u))}if(n){let b=vt(.14,1.5,34,x*10.5,8.1,-1,new ge({map:Em(),roughness:.5}),{cast:!1});r.add(b)}for(let b of[-15.8,15.8]){let M=Ot(new Xn([[2.6,-1.5],[3.4,-1.5],[3.8,-1.15],[3.95,-.7],[3.82,-.35],[3.95,0],[3.82,.35],[3.95,.7],[3.8,1.15],[3.4,1.5],[2.6,1.5]].map(([A,L])=>new pt(T(A),T(L))),32),i.rubber);M.rotation.z=Math.PI/2,M.position.set(T(x*8.8),T(3.95),T(b));let _=_e(2.6,2.7,h,24),y=Ot(new vi(T(2.45),T(.32),8,32),u),R=_e(.75,3.5,u,16);_.rotation.z=R.rotation.z=Math.PI/2,_.position.copy(M.position),R.position.copy(M.position),y.rotation.y=Math.PI/2,y.position.set(T(x*10.25),T(3.95),T(b)),r.add(M,_,y,R);for(let A=0;A<5;A++){let L=vt(.5,2.3,.72,0,0,0,u,{cast:!1}),N=A/5*Math.PI*2;L.position.set(T(x*10.2),T(3.95+Math.cos(N)*1.3),T(b+Math.sin(N)*1.3)),L.rotation.x=N,r.add(L)}}}let S=new le({color:"#000"}),m=new le({color:"#000"}),p=new ge({color:"#e4e4de",roughness:.5}),v=(x,b)=>{let M=new oi([[-9.6,-2.6],[-8.4,-.5],[-4,.25],[0,.4],[4,.25],[8.4,-.5],[9.6,-2.6]].map(([y,R])=>new U(T(y),T(4.1),T(x+b*R)))),_=Ot(new Oi(M,40,T(.75),10),u);for(let y of[-1,1]){let R=Ot(new nn(T(.75),12,8),u);R.position.copy(M.getPoint(y>0?1:0)),r.add(R)}return _};r.add(v(26.1,1),v(-26,-1),vt(7,2,.5,0,6.6,26,h,{cast:!1}),vt(5,1.3,.4,0,6.9,-26.3,p,{cast:!1}),vt(4.4,1.2,.4,0,4.4,27.2,p,{cast:!1}));for(let x=0;x<4;x++)r.add(vt(7.4,.22,.6,0,5.8+x*.55,26.1,u,{cast:!1}));for(let x of[-7.2,7.2]){let b=new ne,M=Math.sign(x);b.add(vt(4.3,1.9,1,0,0,-.1,u,{cast:!1}),vt(3.7,.22,.5,0,-.68,.35,S,{cast:!1}));for(let y of[-.95,.75]){let R=_e(.62,.5,S,20);R.rotation.x=Math.PI/2,R.position.set(T(M*y),T(.12),T(.36)),b.add(R)}let _=vt(4.4,1.3,1,0,0,0,m,{cast:!1});b.position.set(T(x),T(6.9),T(24.6)),b.rotation.y=M*.36,_.position.set(T(x),T(7.7),T(-24.75)),_.rotation.y=-M*.32,r.add(b,_)}let E=null;return n&&(E=new le({color:"#000"}),r.add(vt(8,2.2,2.6,0,16.3,-2,E,{cast:!1}),vt(9,.5,3.2,0,15.2,-2,h))),{group:r,head:S,tail:m,sign:E}}var{road:_o,W:cM,wall:hM}=oe,uM=Ze(),Hn=uM.roadLen,qm=cM/2-hM-2,ei=_o.median/2+_o.beltW,ms=12,_d=8,Bs=1;function dM(i){let t=[],e=Hn/2-ms,n=14;for(let u=0;u<=24;u++)t.push([-e+2*e*u/24,0,0,1]);for(let u=1;u<=n;u++){let d=Math.PI*u/n;t.push([e+Math.sin(d)*ms,-ms+Math.cos(d)*ms,Math.sin(d),Math.cos(d)])}for(let u=1;u<=8;u++)t.push([e-2*e*u/8,-2*ms,0,-1]);for(let u=1;u<=n;u++){let d=Math.PI+Math.PI*u/n;t.push([-e+Math.sin(d)*ms,-ms+Math.cos(d)*ms,Math.sin(d),Math.cos(d)])}let s=4*e+2*Math.PI*ms,r=[],o=[],a=[],l=[],c=0;t.forEach((u,d)=>{d&&(c+=Math.hypot(u[0]-t[d-1][0],u[1]-t[d-1][1]));for(let f of[0,1])r.push(T((f-.5)*i),T(u[1]),T(u[0])),o.push(0,u[3],u[2]),a.push(f,c/s);if(d){let f=d*2;l.push(f-2,f,f-1,f-1,f,f+1)}});let h=new Se;return h.setAttribute("position",new Jt(r,3)),h.setAttribute("normal",new Jt(o,3)),h.setAttribute("uv",new Jt(a,2)),h.setIndex(l),{geo:h,total:s}}var fM={name:"WetRoad",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},time:{value:0},strength:{value:0},edge:{value:0},veil:{value:0},span:{value:1}},vertexShader:"uniform mat4 textureMatrix; varying vec4 vP; varying vec2 vXY; void main(){ vP = textureMatrix*vec4(position,1.0); vXY = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float time, strength, edge, veil, span; varying vec4 vP; varying vec2 vXY;
    float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
    float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    // \u0642\u0637\u0631\u0627\u062A \u0645\u0637\u0628\u0648\u0639\u0629 \u0639\u0644\u0649 \u0627\u0644\u063A\u0634\u0627\u0621: \u0639\u062F\u0633\u0627\u062A \u0635\u063A\u064A\u0631\u0629 \u062A\u0643\u0633\u0631 \u0627\u0644\u0627\u0646\u0639\u0643\u0627\u0633 \u0648\u062A\u0644\u062A\u0642\u0637 \u0636\u0648\u0621 \u0627\u0644\u062D\u0627\u0641\u0629
    vec3 drop(vec2 p, float seed){ vec2 i=floor(p), f=fract(p)-.5; if (h(i+seed) < .5) return vec3(0.); vec2 o=(vec2(h(i+seed+3.1),h(i+seed+7.7))-.5)*.5, d=f-o; float r=.09+.2*pow(h(i+seed+5.3),2.), q=length(d)/r; return q<1. ? vec3(d/r, (1.-q*q)) : vec3(0.); }
    void main(){
      vec2 uv = vP.xy/vP.w, p = vXY*1000.0; float px = fwidth(p.x), near = 1.-smoothstep(.12,.5,px);
      float a = n(p*vec2(.45,.22)+vec2(0.0,time*.5)), b = n(p*1.3-vec2(time*.7,0.0)); vec3 dr = drop(p*.42,0.)+drop(p*.8+9.,21.);
      vec2 rip = (vec2(a,b)-.5)*vec2(.010,.018)+dr.xy*dr.z*.05*near;
      vec3 c = vec3(0.0); float w = 0.0;
      for(int i=-6;i<=6;i++){ float f=float(i)/6.0, k=exp(-f*f*2.6); c += k*min(texture2D(tDiffuse, uv+rip+vec2(0.0,f*.055)).rgb, vec3(3.0)); w += k; }
      float puddle = .55+.45*smoothstep(.35,.7,n(p*vec2(.07,.035)));
      // \u0636\u0648\u0621 \u0628\u0627\u0631\u062F \u064A\u062F\u062E\u0644 \u0645\u0646 \u0627\u0644\u062D\u0627\u0641\u062A\u064A\u0646 \u0648\u064A\u062E\u0641\u062A \u0646\u062D\u0648 \u0627\u0644\u0648\u0633\u0637
      float e = span-abs(p.x), wash = .035+exp(-e*.05)*.11+exp(-e*.35)*.5, spark = smoothstep(.25,.9,dr.z)*smoothstep(-.2,.9,dr.x*sign(p.x))*near*exp(-e*.022)*1.1;
      gl_FragColor = vec4(c/w*strength*puddle+vec3(.55,.7,.8)*veil*(.55+.9*a*b+dr.z*.8)+vec3(.62,.82,1.)*edge*(wash*(.7+.6*a)+spark), 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`};function Ym(i,t){let e=new ne;e.position.set(0,T(Li.y),T(Li.z)),e.rotation.x=-Li.tilt;let n=(K,_t)=>t.add(e,K,_t),s={[-1]:n("decksL","scene"),1:n("decksR","scene")},r={[-1]:n("beltsL","mech"),1:n("beltsR","mech")},o=n("median","mech"),a=[],l=K=>new ge({roughness:.9,...K}),c=[-1,1].map(K=>{let _t=i.tex.asphalt?.normal?.clone()??null;_t&&_t.repeat.set(1,_d);let{geo:ot,total:Pt}=dM(_o.beltW),Ut=rm(K,i.tex.asphalt?.color?.image);Ut.repeat.y=_d;let Nt=Ot(ot,new ge({map:Ut,roughness:.74,normalMap:_t,side:Le}));return Nt.position.x=T(K*(_o.median+_o.beltW)/2),Nt.userData.dyn=!0,r[K].add(Nt),{s:K,map:Ut,beltN:_t,total:Pt}});o.add(vt(_o.median,5,Hn,0,2,0,l({color:"#8d8b86"}))),o.add(vt(1,2.6,Hn-6,0,10.5,0,i.steel));for(let K=-Hn/2+8;K<Hn/2;K+=17)o.add(vt(1.2,8,1.4,0,7,K,i.steel));let h=Gi(i.tex.pavers,.062,{color:i.tex.pavers?.color?"#c9bfb2":"#8a857c",roughness:.95}),u=l({map:om()});for(let K of[-1,1]){let _t=s[K],ot=qm-ei-2;_t.add(vt(ot,4,Hn,K*(ei+2+ot/2),1.5,0,h));let Pt=Ot(new on(T(Hn),T(4.6),T(2.4)),u);Pt.rotation.y=Math.PI/2,Pt.position.set(T(K*(ei+1.4)),T(1.5),0),_t.add(Pt)}let d=Vm(s,ei);Wm(s,ei);let f=l({color:"#222a27",roughness:.45,metalness:.5,envMap:i.env,envMapIntensity:.5}),g=new le({color:"#000"}),S=[];for(let K of[-1,1])for(let _t of[-82,-12,58]){let ot=s[K],Pt=K*(ei+9),Ut=_e(.9,60,f,12),Nt=Ot(new Xn([[2.4,0],[2.4,1.2],[1.5,2],[1.5,6],[1.1,7]].map(([Ht,Wt])=>new pt(T(Ht),T(Wt))),16),f);if(Nt.position.set(T(Pt),T(3.4),T(_t)),ot.add(Nt),Ut.position.set(T(Pt),T(32),T(_t)),ot.add(Ut),ot.add(vt(22,1.1,1.4,Pt-K*10,62,_t,f),vt(10,1.4,4,Pt-K*18.5,61.9,_t,f),vt(8,.8,3,Pt-K*19,60.9,_t,g,{cast:!1})),K>0){let Ht=new rs("#ffbe78",0,.4,2);Ht.position.set(0,T(60),T(_t)),e.add(Ht),S.push(Ht)}a.push({pos:new U(T(Pt-K*19),T(60),T(_t)),color:"#ffc27c",size:.034,ch:"city",gain:.55})}let m=new le({map:cm(),color:"#ffb46a",transparent:!0,opacity:0,blending:an,depthWrite:!1});for(let K of[-1,1])for(let _t of[-82,-12,58]){let ot=new qt(new Te(T(96),T(78)),m);ot.rotation.x=-Math.PI/2,ot.position.set(T(K*(ei-2)),T(.9),T(_t)),ot.renderOrder=1,ot.userData.dyn=!0,o.add(ot)}let p=[l({color:"#d9d5cc"}),l({color:"#17171a"}),l({color:"#5b6b7c"}),l({color:"#8d6f55"})],v=l({color:"#b98f72"});[[-1,-60,0,2],[-1,-56,1,2.6],[-1,4,0,-1],[-1,40,2,.4],[-1,82,3,2.9],[1,-34,1,.3],[1,-30,0,.2],[1,10,3,2.7],[1,44,0,-2.8],[1,76,2,.5]].forEach(([K,_t,ot,Pt],Ut)=>{let Nt=new ne,Ht=K*(ei+24+Ut*7%12),Wt=Ot(new Dn(T(1.7),T(2.6),T(15.5),12),p[ot]),et=Ot(new nn(T(2.1),12,8).scale(1.15,.6,.75),p[ot]),mt=Ot(new nn(T(1.3),12,10),v),Mt=Ot(new nn(T(1.65),12,10,0,6.3,0,1.75),p[ot]);Wt.scale.z=.72,Wt.position.y=T(7.75),et.position.y=T(15.2),mt.position.set(0,T(18),T(.35)),Mt.position.y=T(18.2);let It=_e(3,.7,p[ot],20);It.position.y=T(.35),Nt.add(Wt,et,mt,Mt,It);for(let xt of[-1,1]){let te=_e(.65,8.5,p[ot],8);te.position.set(T(xt*2.5),T(11.4),T(xt*.5)),te.rotation.set(xt*.22,0,xt*.12),Nt.add(te)}Nt.position.set(T(Ht),T(3.5),T(_t)),Nt.rotation.y=Pt,s[K].add(Nt)});let E=ei+6,x=-56,b=_e(1.2,46,i.steel,10);b.position.set(T(E),T(25),T(x)),s[1].add(b),s[1].add(vt(40,1.6,1.6,E-20,48,x,i.steel));let M={},_=l({color:"#141617",side:Le});for(let K of[E-36,E-4])s[1].add(vt(7.5,19,4,K,44,x+1.5,i.rubber));for(let[K,_t,ot]of[["red","#ff2a1a",50],["amber","#ffae1a",44],["green","#22ff88",38]]){let Pt=new le({color:"#000"});M[K]={mat:Pt,c:new jt(_t)};for(let Ut of[E-36,E-4]){let Nt=Ot(new Fi(T(2.3),20),Pt,{cast:!1});Nt.position.set(T(Ut),T(ot),T(x+3.7)),s[1].add(Nt);let Ht=Ot(new Dn(T(2.8),T(2.8),T(3.4),20,1,!0,Math.PI/2,Math.PI),_);Ht.rotation.x=Math.PI/2,Ht.position.set(T(Ut),T(ot),T(x+5.1)),s[1].add(Ht),a.push({pos:new U(T(Ut),T(ot),T(x+5)),color:_t,size:.042,ch:K,gain:.8})}}let y=new rs("#fff",0,.2,2);y.position.set(T(E-36),T(44),T(x+14)),y.layers.enable(Bs),e.add(y);let R=[],A=hm(),L=ah();for(let[K,_t,ot,Pt]of[[-24,12,1,{paint:"#123f78"}],[-57,-50,1,{paint:"#a3141a"}],[24,-18,-1,{paint:"#e2a512",taxi:!0}],[57,62,-1,{paint:"#e9e2d0",kind:"suv"}]]){let Ut=Xm(i,Pt);Ut.group.position.set(T(K),T(1.4),T(_t)),ot<0&&(Ut.group.rotation.y=Math.PI),o.add(Ut.group);let Nt=vt(Math.abs(K)-4,1,2,K/2,3.6,_t,i.rubber);o.add(Nt);let Ht=new le({map:A,color:"#dfeaff",transparent:!0,opacity:0,blending:an,depthWrite:!1}),Wt=Math.min(105,Hn/2-ot*_t-28),et=new qt(new Te(T(58),T(Wt)),Ht);et.rotation.set(-Math.PI/2,0,ot>0?0:Math.PI),et.position.set(T(K),T(1),T(_t+ot*(26+Wt/2))),et.renderOrder=1,et.userData.dyn=!0,o.add(et);let mt=new sr("#e6efff",0,.3,.6,.7,2);mt.position.set(T(K),T(9),T(_t+ot*27)),mt.target.position.set(T(K),T(0),T(_t+ot*80)),e.add(mt,mt.target),mt.layers.enable(Bs);let Mt=ot<0?new rs("#ff2a18",0,.12,2):null;Mt&&(Mt.position.set(T(K),T(8),T(_t-ot*33)),e.add(Mt));for(let xt of[-7.2,7.2])a.push({pos:new U(T(K+xt),T(8.4),T(_t+ot*26.5)),color:"#e4eeff",size:.085,ch:"head",gain:1,dir:ot}),a.push({pos:new U(T(K+xt),T(8.8),T(_t-ot*26.5)),color:"#ff2413",size:.036,ch:"tail",gain:.75,dir:-ot});let It=new qt(new Te(T(31),T(64)),new le({map:L,color:"#000",transparent:!0,opacity:.8,depthWrite:!1}));It.rotation.x=-Math.PI/2,It.position.set(T(K),T(.5),T(_t)),It.userData.dyn=!0,It.layers.enable(Bs),e.add(It),R.push({...Ut,dir:ot,beam:Ht,beamMesh:et,spot:mt,rear:Mt,z:_t,x:K})}let N=qm*2-2,O=300,D=n("backdrop","scene"),k=new qt(new Te(T(N),T(O)),new le({map:od(!1)})),z=new qt(k.geometry,new le({map:od(!0),transparent:!0,opacity:0,blending:an,depthWrite:!1}));z.position.z=6e-4,k.position.y=z.position.y=T(O/2+2),z.userData.dyn=!0,D.add(k,z,vt(N,O,2.4,0,O/2+2,-1.6,i.plastic),vt(N-20,O-30,1.6,0,O/2+2,-4.4,i.alu)),D.position.set(0,0,T(-Hn/2-1)),t.list.at(-1).home.copy(D.position),D.rotation.x=-e.rotation.x;let H=new Da(new Te(T(ei*2),T(Hn)),{shader:fM,textureWidth:768,textureHeight:768,clipBias:1e-4,multisample:0});Object.assign(H.material,{transparent:!0,blending:an,depthWrite:!1}),H.rotation.x=-Math.PI/2,H.position.y=T(.7),H.visible=!1,H.material.uniforms.span.value=ei,e.add(H);let tt=new ge({color:"#dfe6ea",metalness:.4,roughness:.35,envMap:i.env,emissive:"#b9c8d2",emissiveIntensity:.35}),Y=_e(.6,ei*2,tt,12);Y.rotation.z=Math.PI/2,Y.userData.dyn=!0,Y.visible=!1,e.add(Y);let F=new le({color:"#000"});for(let K of[-1,1])s[K].add(vt(.7,.8,Hn-6,K*(ei-.5),1.35,0,F,{cast:!1}));e.traverse(K=>{K!==H&&K.layers.enable(Bs)});for(let K of R)ds(K.group),K.group.userData.dyn=!0;e.traverse(K=>{(K.isLight||K===H)&&(K.userData.dyn=!0)});let G=new jt,Z=0,gt=0,V={car:1,rain:0,city:0,film:0};function Et(K,{scene:_t,speed:ot,power:Pt=1,gain:Ut=1,film:Nt}){let Ht=Pt*Ut,Wt=Math.min(1.3,Ut)*Pt,et=Math.min(1.15,Ut**.85),mt={rain:_t==="rain"?1:0,city:_t==="city"?1:0},Mt=1-Math.exp(-K*3.2);Nt!==void 0?(V.film=Math.min(1,Nt),V.rain=Math.min(1,Math.max(0,Nt-1))):(V.film=mt.rain?Math.min(1,V.film+K/1.3):V.rain<.2?Math.max(0,V.film-K/1.3):V.film,V.rain+=((mt.rain&&V.film>.85?1:0)-V.rain)*Mt),V.city+=(Math.max(mt.city,mt.rain*.55)-V.city)*Mt,Z=mt.city?(Z+K)%14:0;let It=Z<7?"green":Z<8.6?"amber":"red",xt=mt.city&&It!=="green"?0:1,te=.16*ot*Pt,it=gt;gt+=(te*xt-gt)*(1-Math.exp(-K*(xt?1.6:2.4)));let Tt=mt.city&&(It==="red"||it-gt>1e-4)?1:0;for(let ht of c){let Kt=ht.s*gt*K;ht.map.offset.y=(ht.map.offset.y-Kt/T(ht.total)*_d)%1,ht.beltN&&(ht.beltN.offset.y=ht.map.offset.y)}for(let ht of R)ht.head.color.set("#eaf2ff").multiplyScalar(3*et),ht.tail.color.set("#ff1c0c").multiplyScalar((1+Tt*1.6)*et),ht.sign&&ht.sign.color.set("#ffd27a").multiplyScalar(1.5*et*Pt),ht.beam.opacity=(.24-V.rain*.06)*Wt,ht.spot.intensity=.085*Ht,ht.rear&&(ht.rear.intensity=.0016*(1+Tt*1.8)*Ht);d.forEach(ht=>{ht.emissiveIntensity=V.city*.85*Ut}),g.color.set("#ffcf94").multiplyScalar(V.city*2.4*et),S.forEach(ht=>{ht.intensity=V.city*.011*Ht}),m.opacity=V.city*.34*Wt,z.material.opacity=V.city*.8*Math.min(1.2,Ut);for(let ht in M)M[ht].mat.color.copy(M[ht].c).multiplyScalar(.05+(ht===It?V.city*1.8*et:0));y.color.copy(G.copy(M[It].c)),y.intensity=V.city*.0022*Ht;let At=V.film,Ct=At*At*(3-2*At),B=H.material.uniforms;H.visible=At>.01&&Pt>.9,H.scale.y=Math.max(.01,Ct),H.position.z=T(-Hn/2+Hn*Ct/2),Y.visible=H.visible,Y.position.set(0,T(.95),T(-Hn/2+Hn*Ct)),F.color.set("#bfe0ff").multiplyScalar(.04+V.rain*2.6*et*Pt),B.strength.value=.2*(.6*At+.4*V.rain),B.edge.value=V.rain*Math.min(1.2,Ut),B.veil.value=.11*At*(1-V.rain*.75),B.time.value+=K;let Xt={head:et,tail:(.7+Tt*.6)*et,city:V.city*et};for(let ht in M)Xt[ht]=ht===It?V.city*et:0;return{lvl:Xt,w:V,sig:It,v:gt}}return{group:e,sides:s,halos:a,cars:R,wet:H,film:Y.position,edge:T(ei-.5),reach:T(Hn/2-4),update:Et}}var xd=Object.fromEntries(Gm.map(i=>[i.id,i]));function zs(i,t,e){let n=new Nn(i,{depth:T(e-t),bevelEnabled:!1,curveSegments:20});return n.rotateY(Math.PI/2),n.translate(T(t),0,0),n}var $m=(i,t)=>new pt(-T(i),T(t)),Ua=(i,t,e)=>{let n=new ai;return n.absarc(-T(i),T(t),T(e),0,Math.PI*2,!0),n},Zm=(i,t,e,n)=>{let s=new ai;return s.absarc(-T(i)-T(e/2),T(t),T(n),Math.PI*1.5,Math.PI*.5,!0),s.absarc(-T(i)+T(e/2),T(t),T(n),Math.PI*.5,-Math.PI*.5,!0),s.closePath(),s},mr=(i,t,[e,n],s,r,o=28)=>{let a=_e(s,t-i,r,o);return a.rotation.z=Math.PI/2,a.position.set(T((i+t)/2),T(n),T(e)),a};function pM(i){let e=go(i)/2,n=e+.5*.95,s=e-.5*1.2,r=new en,o=Math.PI*2/i,a=(c,h)=>[-T(c)*Math.cos(h),T(c)*Math.sin(h)];for(let c=0;c<i;c++)for(let[h,u]of[[s,-.34],[e,-.25],[n,-.13],[n,.13],[e,.25],[s,.34]]){let[d,f]=a(h,(c+u)*o);c||u>-.34?r.lineTo(d,f):r.moveTo(d,f)}r.closePath();let l=new ai;l.absarc(0,0,T(2.2),0,Math.PI*2,!0),r.holes.push(l);for(let c=0;c<5;c++){let[h,u]=a(e*.6,c*Math.PI*.4),d=new ai;d.absarc(h,u,T(e*.2),0,Math.PI*2,!0),r.holes.push(d)}return r}function mM(){let i={gLayR:0,gLayL:0},t=Object.fromEntries(hh.map(n=>[n.id,n])),e=(n,s)=>{let r=t[n],o=t[s],a=Math.atan2(o.at[1]-r.at[1],o.at[0]-r.at[0]),l=Math.PI*2/r.n,c=Math.PI*2/o.n,h=((i[n]-a)%l+l)%l;i[s]=a+Math.PI-h*r.n/o.n+0*c+c/2};return e("gLayR","gRollerR"),e("gLayL","gIdler"),e("gIdler","gRollerL"),e("gLayL","gMotor"),i}function Jm(i,t,e,n){var Y;let s=(F,G="")=>{let Z=xd[F];return t.add(Z.frame==="deck"?e:n,F+G,Z.kind||"mech")},r=F=>F>0?"R":"L",o=(F,G,Z,gt=()=>!0)=>{for(let V of xd[G].solids)gt(V)&&F.add(V.poly?Ot(zs(new en(V.poly.map(([Et,K])=>$m(Et,K))),V.x0,V.x1),Z):mr(V.x0,V.x1,[V.z,V.y],V.r,Z));return F},a=F=>G=>Math.sign(G.x0+G.x1)===F,l=[],c=(F,G)=>(F.userData.dyn=!0,l.push([F,G]),F),h=()=>{let F=new en(ch.map(([G,Z])=>$m(G,Z)));F.holes.push(Ua(...Qt.front,2.6),Zm(Qt.rear[0],Qt.rear[1],8,2.6),Ua(...Qt.lay,5),Ua(...Qt.cord,1.6),Ua(...Qt.spool,4.2),Ua(Qt.film[0]+.5,Qt.film[1],1.8));for(let G of[-62,-24,14,50])F.holes.push(Zm(G,-17,14,6));return F},u={[-1]:i.alu,1:i.alu.clone()},d={};for(let F of[-1,1]){let G=s("plates",r(F)),[Z,gt]=F>0?[85,88]:[-88,-85];d[F]=G,G.add(Ot(zs(h(),Z,gt),u[F]));for(let V of[[-95,-30.5],[-15,-31],[60,-50]])G.add(mr(F>0?88:-90.4,F>0?90.4:-88,V,3.5,i.steel,6))}s("center").add(Ot(zs(h(),-1.5,1.5),i.alu)),o(s("fixed"),"fixed",i.steel);for(let F of[-1,1]){o(s("spacers",r(F)),"spacers",i.alu,a(F)),o(s("beds",r(F)),"beds",i.bed,a(F));let G=_e(1.5,22,i.steel,12);G.rotation.x=Math.PI/2,G.position.set(T(F*91.5),T(-12),T(Qt.rear[0]-15)),o(s("tension",r(F)),"tension",i.alu,Z=>Z.poly[0][1]===-18&&a(F)(Z)).add(G)}let f=(()=>{let F=new en,G=44;for(let gt=0;gt<G;gt++)for(let[V,Et]of[[10.55,-.3],[11,-.15],[11,.15],[10.55,.3]]){let K=(gt+Et)/G*Math.PI*2;gt||Et>-.3?F.lineTo(T(V)*Math.cos(K),T(V)*Math.sin(K)):F.moveTo(T(V)*Math.cos(K),T(V)*Math.sin(K))}F.closePath();let Z=new ai;return Z.absarc(0,0,T(8),0,Math.PI*2,!0),F.holes.push(Z),F})(),g=(F,G,Z,gt,V)=>{let Et=(_t,ot)=>{let Pt=new en;Pt.absarc(0,0,T(_t),0,Math.PI*2);let Ut=new ai;return Ut.absarc(0,0,T(ot),0,Math.PI*2,!0),Pt.holes.push(Ut),Pt},K=gt-V;F.add(Ot(zs(Et(gt,gt-K*.27),G,Z),i.steel),Ot(zs(Et(V+K*.27,V),G,Z),i.steel),Ot(zs(Et(gt-K*.27,V+K*.27),G+.5,Z-.5),i.plastic))};for(let F of[-1,1]){let G=s("rollers",r(F)),Z=t.add(e,"bearIn"+r(F),"mech"),gt=t.add(e,"bearOut"+r(F),"mech");for(let V of[Qt.front,Qt.rear]){let[Et,K]=F>0?[4,77]:[-77,-4],_t=new ne;_t.position.set(0,T(V[1]),T(V[0])),_t.add(Ot(zs(f,Et,K),i.roller)),G.add(c(_t,F));for(let[ot,Pt]of[[Z,F>0?Et:K-5],[gt,F>0?K-5:Et]]){let Ut=new ne;Ut.position.copy(_t.position),g(Ut,Pt,Pt+5,8,2.5),ot.add(Ut)}}}o(s("lay"),"lay",i.steel);for(let F of[-1,1]){let G=s("layBearings",r(F)),Z=new ne;Z.position.set(0,T(Qt.lay[1]),T(Qt.lay[0])),g(Z,F>0?84.8:-88.8,F>0?88.8:-84.8,5,2.5),G.add(Z)}let S=mM(),m={[-1]:s("gears","L"),1:s("gears","R")},p={};for(let F of hh){p[Y=F.n]??(p[Y]=zs(pM(F.n),-md/2,md/2));let G=new ne;G.add(Ot(p[F.n],F.id==="gMotor"?i.brass:i.pom)),G.position.set(T(F.x),T(F.at[1]),T(F.at[0])),G.rotation.x=-S[F.id],m[Math.sign(F.x)].add(c(G,F.spin))}o(s("idlerPin"),"idlerPin",i.steel);let v=s("motor");v.add(mr(-75,-54,Qt.motor,12.5,i.steel),mr(-54,-26,Qt.motor,12.2,i.can),mr(-26,-23,Qt.motor,10.5,i.plastic));for(let F of[-5,5])v.add(vt(3,2.4,.6,-21.5,Qt.motor[1]+F,Qt.motor[0],i.copper));o(s("motorShaft"),"motorShaft",i.steel),o(s("bracket"),"bracket",i.alu);for(let F of[-1,1])o(s("filmRoller",r(F)),"filmRoller",i.plastic,a(F)).add(mr(F>0?.2:-88,F>0?88:-.2,Qt.film,1.6,i.steel));o(s("cover"),"cover",i.black),o(s("rearCover"),"rearCover",i.black),o(s("cordShaft"),"cordShaft",i.steel);let E=s("spool"),x=new ne;x.position.set(0,T(Qt.spool[1]),T(Qt.spool[0])),E.add(x),x.userData.dyn=!0;for(let F of xd.spool.solids)x.add(mr(F.x0,F.x1,[0,0],F.r,F.r>2?i.pom:i.steel));s("filmMotor").add(vt(9,10,12,65.5,Qt.spool[1],Qt.spool[0],i.brass),vt(15,10,12,77.5,Qt.spool[1],Qt.spool[0],i.can));let M=t.add(e,"cords","mech"),_=new le({color:"#8fa0aa"});for(let F of[-73.5,-6.5,6.5,73.5]){let G=new oi([[112,.5],[117,-.7],[119.6,-3],[118,-12],[109.5,-46]].map(([Z,gt])=>new U(T(F>70?F-(gt<-20?16.5:0):F),T(gt),T(Z))));M.add(Ot(new Oi(G,24,T(.35),5),_))}for(let F of[-1,1])o(s("ledges",r(F)),"ledges",i.alu,a(F));o(s("tray"),"tray",i.alu),o(s("rails"),"rails",i.steel),o(s("legs"),"legs",i.rubber);let y=s("psu");y.add(vt(99,30,82,-148.5,39,-145,i.alu),vt(84,14,13,-148.5,47,-99.5-6,i.plastic));for(let F=0;F<4;F++)for(let G=0;G<9;G++)y.add(vt(5,.4,5,-182+G*8.4,54.1,-176+F*9,i.black,{cast:!1}));for(let F=0;F<7;F++)y.add(vt(6,1,6,-184.5+F*12,54.3,-105.5,i.copper,{cast:!1}));let R=s("pcb");R.add(vt(88,2,70,146,31,-141,i.pcb),vt(24,3,24,124,33.5,-148,i.plastic),vt(30,12,12,165,38,-163,i.pom),vt(16,4,12,160,34,-138,i.plastic),vt(16,4,12,160,34,-120,i.plastic));for(let F=0;F<5;F++){let G=_e(3,9,F%2?i.can:i.plastic,16);G.position.set(T(112+F*8),T(36.5),T(-114)),R.add(G),R.add(vt(4,.6,4,153+F*6,44.2,-163,i.copper,{cast:!1}))}for(let[F,G]of[[106,-172],[186,-172],[106,-110],[186,-110]]){let Z=_e(2,8,i.steel,10);Z.position.set(T(F),T(28),T(G)),R.add(Z)}let A=s("fan"),L=new ne,N=new en([[-20,-20],[20,-20],[20,20],[-20,20]].map(([F,G])=>new pt(T(F),T(G))));{let F=new ai;F.absarc(0,0,T(18.6),0,Math.PI*2,!0),N.holes.push(F)}let O=Ot(new Nn(N,{depth:T(10),bevelEnabled:!1}),i.plastic);O.position.set(T(130),T(62),T(-210.5)),A.add(O),L.position.set(T(130),T(62),T(-205)),L.userData.dyn=!0;{let F=_e(7,7,i.plastic);F.rotation.x=Math.PI/2,L.add(F);for(let G=0;G<7;G++){let Z=new ne,gt=vt(11,9,1,12,0,0,i.rubber);gt.rotation.x=.6,Z.add(gt),Z.rotation.z=G/7*Math.PI*2,L.add(Z)}}A.add(L);let D=s("inlet");D.add(vt(48,27,22.5,-136,69.5,-199.2,i.plastic),vt(10,16,2,-119,69.5,-211,new ge({color:"#a51d1d",roughness:.5})));let k=t.add(n,"wires","mech"),z=(F,G,Z=.9,gt=k)=>gt.add(Ot(new Oi(new oi(F.map(V=>new U(...V.map(T)))),40,T(Z),7),new ge({color:G,roughness:.6})));z([[-136,60,-188],[-150,64,-150],[-176,62,-108],[-178,55,-104]],"#26282b",2,D);for(let[F,G]of[[0,"#b3231f"],[3,"#1b1c1e"]])z([[-116+F,54,-104],[-112+F,40,-86],[-60,26.5,-84+F],[60,26.5,-84+F],[140,28,-92+F],[152+F,45,-152]],G),z([[160+F,45,-152],[130,30,-80+F],[60,26,-40+F],[0,26,-10+F],[-16,48,0+F],[-21,71,2+F]],G,.7),z([[168+F,45,-152],[160,28,-60+F],[125,26,0+F],[100,45,14+F],[86.5,66,21+F]],G,.7);z([[172,45,-160],[176,60,-186],[172,84,-196]],"#e0b12f",.7,A),z([[176,45,-156],[196,60,-120],[196,84,-60]],"#2f6fb5",.8,A);function H(F,G,Z){let gt=G*F/T(mo.belt);for(let[V,Et]of l)V.rotation.x+=gt*Et;x.rotation.x=Z*18,L.rotation.z-=F*22}return{update:H,plates:d,gearG:m,clear:F=>{let G=u[1];G.transparent=F,G.opacity=F?.3:1,G.depthWrite=!F,G.needsUpdate=!0}}}var gM={bare:{ref:0,size:1,gain:1},plain:{ref:1,size:1.08,gain:1.05,ghost:.5},drive:{ref:2,size:.6,gain:.62,warm:!0}};function Km(i,t){let e=am(),n=lm(),s=new ne,r=[],o=(d,f,g)=>{let S=new Vo(new Zr({map:d,color:f,transparent:!0,blending:an,depthWrite:!1,stencilWrite:!0,stencilRef:g,stencilFunc:Au}));return S.renderOrder=11,s.add(S),S};for(let d of i){let f={...d,parts:[]};for(let[g,S]of Object.entries(gM)){let m=new jt(d.color);S.warm&&d.ch==="head"&&m.lerp(new jt("#ffe9b8"),.45);let p=o(e,m,S.ref);p.material.color.multiplyScalar(4),g==="bare"&&p.layers.enable(Bs),f.parts.push({s:p,size:S.size,gain:S.gain,off:0}),S.ghost&&(d.ch==="head"||d.ch==="city")&&(f.parts.push({s:o(n,"#9db8ff",S.ref),size:.34,gain:S.ghost*.3,off:1}),f.parts.push({s:o(e,"#b7ffd9",S.ref),size:.3,gain:S.ghost*.5,off:-.8}))}r.push(f)}let a=new U,l=new U,c=new U,h=new U;function u(d,f,g,S=1){let m=p=>Math.min(1,d.position.distanceTo(p)/.62);h.set(1,0,0).applyQuaternion(d.quaternion);for(let p of r){a.copy(p.pos).applyMatrix4(t.matrixWorld),l.copy(d.position).sub(a).normalize();let v=1;p.dir&&(c.set(0,.5,p.dir).normalize().transformDirection(t.matrixWorld),v=Math.max(0,c.dot(l))**1.5);let E=(f[p.ch]||0)*p.gain*v;for(let x of p.parts){if(x.s.visible=E>.01,!x.s.visible)continue;let b=p.size*x.size*(1+g*.25)*(.55+.45*Math.min(1,E))*m(a)*S;x.s.scale.set(b,b,1),x.s.position.copy(a).addScaledVector(l,.022).addScaledVector(h,x.off*.011),x.s.position.y+=Math.abs(x.off)*.006,x.s.material.opacity=Math.min(1,E*x.gain)}}}return{group:s,update:u}}var _M={round:{w:.0232,h:.0222,n:2,t:.0032},panto:{w:.0243,h:.0222,n:2.35,t:.0038,taper:.1},square:{w:.0262,h:.0196,n:4,t:.0044,taper:.07},rect:{w:.0266,h:.0168,n:4.6,t:.0034,taper:.04},cat:{w:.0264,h:.0194,n:2.9,t:.0046,taper:.12,cat:.0062},pilot:{w:.0284,h:.0238,n:2.5,t:.0016,taper:.17,drop:.0035},wire:{w:.0238,h:.0214,n:2.1,t:.0013}},Fa=.0092,uh=40,yd=i=>-i*i*1.5;function jm(i,t,e=0){let n=t*(Fa+i.w+i.t),s=[];for(let r=0;r<uh;r++){let o=r/uh*Math.PI*2,a=Math.cos(o),l=Math.sin(o),c=g=>Math.sign(g)*Math.abs(g)**(2/i.n),h=(i.w+e)*c(a),u=(i.h+e)*c(l);h*=1+(i.taper||0)*(u/i.h);let d=Math.max(0,a);i.cat&&(u+=i.cat*d*d*Math.max(0,l+.25)),i.drop&&(u-=i.drop*Math.max(0,-l)*(a+.35));let f=n+t*h;s.push(new U(f,u,yd(f)))}return t>0?s:s.reverse()}function xM(i){let t=_M[i],e=t.t<.002,n=e?.0018:.0036,s=[],r=[],o=(h,u,d)=>new U(h,u,d);for(let h of[-1,1]){s.push(Mi(jm(t,h,t.t/2),ti(t.t,n,e?6:8,e?1:.6),{closed:!0}));let u=jm(t,h,2e-4),d=u.reduce((b,M)=>b.add(M),o(0,0,0)).divideScalar(uh),f=[],g=[];u.forEach((b,M)=>{let _=u[(M+1)%uh];for(let y of[d,b,_])f.push(y.x,y.y,y.z+(y===d?.0022:0)),g.push(y.x,y.y)});let S=new Se;S.setAttribute("position",new Jt(f,3)),S.setAttribute("uv",new Jt(g,2)),S.computeVertexNormals(),r.push(S);let m=h*(Fa+t.w*2+t.t*2+5e-4),p=t.h*(e?.5:.56)+(t.cat||0)*.6,v=yd(m),E=[];E.push(o(m-h*.0035,p,v),o(m+h*.0018,p,v-.002),o(m+h*.0032,p,v-.008));for(let b=1;b<=9;b++){let M=b/9,_=Math.max(0,M-.7)/.3;E.push(o(m+h*(.0032+.003*Math.sin(M*2.4)-.006*_),p-8e-4*M*4-.023*_**1.6,v-.008-.124*M))}s.push(Mi(E,e?ti(.0018,.0014,6):ti(.0058,.0026,8,.6),{up:[h,0,0],scale:b=>e?b>.72?2.1:1:1.05-.28*Math.sin(b*Math.PI)}));let x=new nn(.0032,8,6);x.scale(.45,1.35,.8),x.translate(h*(Fa-.0018),-t.h*.22,-.0052),s.push(x)}let a=t.h*(e?.34:.26),l=(h,u)=>Mi([-1,-.6,-.2,.2,.6,1].map(d=>o(d*(Fa+t.t*.9),h+(1-d*d)*.0022,yd(d*Fa)+(1-d*d)*8e-4)),e?ti(u*.4,u*.4,6):ti(u,n,8,.6));s.push(l(a,e?.004:.0052)),i==="pilot"&&s.push(l(t.h*.82,.004));let c=h=>sh(h.map(u=>u.index?u.toNonIndexed():u));return{frame:c(s),lens:c(r),low:-(t.h+t.t)-(t.drop||0)}}function dh(i){let t=h=>new ge({envMap:i,envMapIntensity:.9,...h}),e={roughness:.16,envMapIntensity:.75},n=t({color:"#e9f1f2",roughness:.03,transparent:!0,opacity:.17,depthWrite:!1,side:Le,envMapIntensity:2.2}),s=(h,u=.86)=>t({color:h,roughness:.05,transparent:!0,opacity:u,depthWrite:!1,side:Le,envMapIntensity:1.1}),r=t({...e,map:fm()}),o=t({color:"#d3a860",metalness:1,roughness:.2}),a=t({color:"#6b7077",metalness:1,roughness:.28}),l=t({...e,color:"#0c0c0e"}),c=[["panto",r,n],["square",l,n],["pilot",o,s("#3d3a22")],["round",t({...e,color:"#4a2313"}),n],["cat",t({...e,color:"#5a1220"}),n],["wire",o,n],["rect",a,n],["square",r,s("#2a1a10")],["panto",t({...e,color:"#d8c3a4",transparent:!0,opacity:.72}),n],["rect",t({...e,color:"#17283f"}),n],["cat",l,s("#14161a")],["wire",a,n]].map(([h,u,d])=>({...xM(h),m:u,l:d,at:[]}));return{count:c.length,place(h,u,d,f,g,S=0,m=0){let p=c[h%c.length];p.at.push([u,new he().compose(new U(d,f-p.low,g),new Wn().setFromEuler(new _i(m,S,0)),new U(1,1,1))])},build(){let h=new ne;for(let u of c)for(let[d,f]of[[u.frame,u.m],[u.lens,u.l]]){if(!u.at.length)continue;let g=new tr(d,f,u.at.length);u.at.forEach(([S,m],p)=>{S.updateWorldMatrix(!0,!1),g.setMatrixAt(p,new he().multiplyMatrices(S.matrixWorld,m))}),g.receiveShadow=d===u.frame,g.renderOrder=d===u.lens?2:0,h.add(g)}return h},one(h){let u=c[h],d=new ne;return d.add(new qt(u.frame,u.m),new qt(u.lens,u.l)),d}}}var vd=-.29,gs=vd,gr=.17,be={x:3.3,z:4.4,h:2.9},di={y0:.98,step:.28,rows:5},fh=di.y0+di.step*di.rows;function Qm(i,t=!1){let e=new ne,n=i.env,s=i.tex,r=it=>new ge({envMap:n,envMapIntensity:.6,roughness:.9,...it}),o=(it,Tt,At,Ct,B,Xt,ht,Kt)=>vt(it*1e3,Tt*1e3,At*1e3,Ct*1e3,B*1e3,Xt*1e3,ht,Kt),a=Gi(s.wall,2,{envMap:n,envMapIntensity:.8}),l=r({color:"#f1eee8",envMapIntensity:.7});a.color.setRGB(.2,.36,.28);let c=Gi(s.floor,1.2,{envMap:n,color:s.floor?.color?"#cfc8c4":"#b9b3a8",envMapIntensity:.35}),h=Gi(s.marble,1,{envMap:n,color:s.marble?.color?"#b3aea4":"#8f8a80",envMapIntensity:.4});for(let it of[h.map,h.roughnessMap])it&&(it.wrapS=Gr);e.userData.counter=pd(h,{size:t?320:640,gain:1.7}),e.userData.floor=pd(c,{size:t?320:640,gain:2.4});let u=new le({color:"#ffe3bd"}),d=new le({map:pm()});u.color.multiplyScalar(4.2),d.color.setRGB(.62,.47,.31);let f=new le({map:gm(),transparent:!0,opacity:.34,blending:an,depthWrite:!1}),g=new ge({color:"#dfe3e2",metalness:1,roughness:.02,envMap:n,envMapIntensity:.85}),S=new le({map:ah(),color:"#000",transparent:!0,opacity:.34,depthWrite:!1,toneMapped:!1}),m=dh(n),p=(it,Tt,At,Ct,B=.002,Xt=e)=>{let ht=new qt(new Te(At,Ct),S);ht.rotation.x=-Math.PI/2,ht.position.set(it,B,Tt),Xt.add(ht)},v=(it,Tt,At)=>Ot(dr(new Te(it,Tt)),At,{cast:!1}),E=be.z-gs+gr,x=(be.z+gs-gr)/2,b=v(be.x*2,E,c);b.rotation.x=-Math.PI/2,b.position.z=x,e.add(b);let M=v(be.x*2,E,l);M.rotation.x=Math.PI/2,M.position.set(0,be.h,x),M.receiveShadow=!1,e.add(M);let _=v(be.x*2,be.h,a);_.rotation.y=Math.PI,_.position.set(0,be.h/2,be.z),e.add(_);let y=new le({map:cd()}),R=new le({map:cd(!0),transparent:!0}),A={};for(let[it,Tt]of[["side",E-.3],["ahead",be.x*2-.3]]){let At=A[it]=new ne,Ct=new Te(Tt,be.h-.25),B=new qt(Ct,R);B.position.z=.004,At.add(new qt(Ct,y),B),At.userData.dyn=!0,e.add(At),it==="side"?(At.rotation.y=-Math.PI/2,At.position.set(be.x-.004,be.h/2-.05,x)):(At.rotation.y=Math.PI,At.position.set(0,be.h/2-.05,be.z-.004))}let L=v(E,be.h,a);L.rotation.y=-Math.PI/2,L.position.set(be.x,be.h/2,x),e.add(L),e.userData.daylight=(it,Tt)=>{A.side.visible=it==="side",A.ahead.visible=it==="ahead",R.opacity=1-Tt};for(let it of[-2.4,-1.2,0,1.2,2.4])for(let Tt of[.45,1.75,3.05]){let At=Ot(new vi(.052,.007,8,32),i.brass,{cast:!1});At.rotation.x=Math.PI/2,At.position.set(it,be.h-.004,Tt);let Ct=new qt(new Fi(.046,24),u);Ct.rotation.x=Math.PI/2,Ct.position.set(it,be.h-.006,Tt),e.add(At,Ct)}let N=(it,Tt,At,Ct,B,Xt)=>{let ht=Math.round((Tt-it)/.03),Kt=(Tt-it)/ht,Rt=Kt*.46;Xt.add(o(Tt-it,Ct-At,.01,(it+Tt)/2,(At+Ct)/2,B-Rt-.005,i.walnut,{cast:!1}));for(let lt=0;lt<ht;lt++){let ct=new Dn(Rt,Rt,Ct-At,10,1,!0,-Math.PI/2,Math.PI).toNonIndexed(),wt=ct.attributes.uv,I=Math.abs(Math.sin(lt*91.7+it)*437.5)%1;for(let w=0;w<wt.count;w++)wt.setXY(w,wt.getX(w)*Rt*3.1+I*3,wt.getY(w)*(Ct-At)+I*5);ct.translate(it+(lt+.5)*Kt,(At+Ct)/2,B-Rt),Xt.add(Ot(ct,i.walnut))}},O=0;function D(it){let Tt=new ne,At=(ht,Kt,Rt,lt)=>Tt.add(o(Kt-ht,lt-Rt,.006,(ht+Kt)/2,(Rt+lt)/2,-.026,i.black,{cast:!1}),o(Kt-ht-.003,lt-Rt-.003,.022,(ht+Kt)/2,(Rt+lt)/2,-.011,i.walnut));for(let{x0:ht,x1:Kt,type:Rt,base:lt}of it){let ct=Kt-ht,wt=(ht+Kt)/2;if(Rt==="niche"){At(ht,Kt,0,di.y0-.02),At(ht,Kt,fh+.02,be.h);let I=.045,w=ct-I*2;for(let W of[-1,1])Tt.add(o(I,fh-di.y0+.04,gr,wt+W*(ct/2-I/2),(fh+di.y0)/2,-gr/2,i.walnut));for(let W=0;W<=di.rows;W++){let st=di.y0+W*di.step;if(Tt.add(o(w,.02,gr-.004,wt,st,-gr/2,i.walnut)),W&&Tt.add(o(w-.01,.005,.012,wt,st-.0125,-.016,u,{cast:!1})),W===di.rows)continue;let J=new qt(new Te(w,di.step-.02),d);J.position.set(wt,st+di.step/2,-gr+.004),Tt.add(J);let St=Math.floor(w/.2);for(let ut=0;ut<St;ut++)O++,m.place(O*5+(O/7|0),Tt,wt+(ut-(St-1)/2)*w/St,st+.0105,-.03,Math.sin(O*7.3)*.09)}Tt.add(o(ct,.006,.006,wt,di.y0-.014,.002,i.brass),o(ct,.006,.006,wt,fh+.014,.002,i.brass))}else{let I=Rt==="mirror"?null:2.42;if(Rt==="sign"?(At(ht,Kt,0,.86),N(ht+.004,Kt-.004,.86,be.h,0,Tt)):I?(At(ht,Kt,0,I),At(ht,Kt,I,be.h)):At(ht,Kt,0,be.h),Rt==="mirror"){let w=ct-.12,W=2.1,st=1.2;Tt.add(o(w,W,.016,wt,st,.008,i.brass));let J=new qt(new Te(w-.024,W-.024),g);J.position.set(wt,st,.0165),Tt.add(J)}if(Rt==="chart"){Tt.add(o(.46,.78,.035,wt,1.6,.0175,i.brass));let w=new qt(new Te(.43,.75),new le({map:_m()}));w.position.set(wt,1.6,.0355),Tt.add(w)}if(Rt==="sign"){let w=(st,J,St)=>{let ut=new qt(new Te(.96,.36),St);return Object.assign(St,{map:st,transparent:!0,depthWrite:!1}),ut.position.set(wt,1.98,J),ut.userData.dyn=!0,Tt.add(ut),ut};w(ld("\u0628\u0635\u0631\u064A\u0627\u062A",!0),.006,new le({blending:an,opacity:.7})).renderOrder=1;let W=ld("\u0628\u0635\u0631\u064A\u0627\u062A",!1);for(let st=0;st<7;st++)w(W,.02+st*.0025,r({color:st<6?"#8a6a38":"#e2bd7c",metalness:1,roughness:.34,envMapIntensity:1.7})).renderOrder=2+st}}if(lt){let[I,w]=lt===!0?[ht,Kt]:lt,W=w-I,st=(I+w)/2,J=.34,St=.86;Tt.add(o(W,St-.08,J,st,(St+.08)/2,J/2,i.walnut),o(W-.02,.08,J-.05,st,.04,J/2-.02,i.black),o(W,.012,J+.016,st,St+.022,J/2+.004,i.walnut),o(W,.016,J+.02,st,St+.008,J/2+.005,i.brass));for(let ut=0;ut<4;ut++){let j=.18+ut*.195;Tt.add(o(W-.03,.184,.016,st,j,J+.006,i.walnut),o(Math.min(.18,W*.3),.008,.014,st,j+.05,J+.022,i.brass))}p(st,J/2+.05,W+.22,J+.3,.003,Tt)}}let Ct=it.at(-1).x1-it[0].x0,B=(it.at(-1).x1+it[0].x0)/2,Xt=new qt(new Te(Ct,.62),f);return Xt.position.set(B,be.h-.31,.007),Xt.renderOrder=1,Tt.add(Xt,o(Ct,.035,.05,B,be.h-.0175,.075,l,{cast:!1}),o(Ct,.006,.03,B,be.h-.006,.03,u,{cast:!1})),Tt}let k=D([{x0:-3.3,x1:-2.35,type:"niche",base:!0},{x0:-2.35,x1:-1.75,type:"mirror"},{x0:-1.75,x1:-.62,type:"niche",base:[-1.75,-.97]},{x0:-.62,x1:.62,type:"sign"},{x0:.62,x1:1.75,type:"niche",base:[.97,1.75]},{x0:1.75,x1:2.35,type:"mirror"},{x0:2.35,x1:3.3,type:"niche",base:!0}]);k.position.z=gs;let z=D([{x0:0,x1:.5,type:"panel"},{x0:.5,x1:1.6,type:"niche",base:!0},{x0:1.6,x1:2.3,type:"chart"},{x0:2.3,x1:3.4,type:"niche",base:!0},{x0:3.4,x1:4,type:"mirror"},{x0:4,x1:4.69,type:"panel"}]);z.rotation.y=Math.PI/2,z.position.set(-be.x,0,be.z),e.add(k,z);let H=1900,tt=ke.depth,Y=ke.frontZ-tt/2,F=.09,G=(it,Tt,At)=>{let Ct=new en,B=it/2e3,Xt=Tt/2e3;return Ct.moveTo(-B,Xt),Ct.lineTo(-B,-Xt+At),Ct.quadraticCurveTo(-B,-Xt,-B+At,-Xt),Ct.lineTo(B-At,-Xt),Ct.quadraticCurveTo(B,-Xt,B,-Xt+At),Ct.lineTo(B,Xt),Ct.closePath(),Ct},Z=(it,Tt,At,Ct,B,Xt,ht=Y)=>{let Kt=new Nn(G(it,Tt,At),{depth:Ct,bevelEnabled:!1,curveSegments:20});Kt.rotateX(-Math.PI/2);let Rt=Ot(dr(Kt),Xt);Rt.position.set(0,B,T(ht)),e.add(Rt)},gt=T(ke.h);Z(H-60,tt-40,.07,gt-.13,.08,i.walnut,Y-20),Z(H-110,tt-80,.06,.08,0,i.brass,Y-30),Z(H-4,tt-4,F,.034,gt-.0545,i.brass);{let it=new Nn(G(H,tt,F),{depth:.0166,bevelSize:.0017,bevelThickness:.0017,bevelOffset:-.0017,bevelSegments:2,curveSegments:24});it.rotateX(-Math.PI/2),it.translate(0,.0017,0);let Tt=it.attributes.position,At=it.attributes.uv;for(let B=0;B<Tt.count;B++)At.setXY(B,Tt.getX(B)/(H/2e3)*.995,.5-Tt.getZ(B)/T(tt)*.98);let Ct=Ot(it,h);Ct.position.set(0,gt-.02,T(Y)),e.add(Ct)}let V=T(ke.frontZ-40);N(-.85,.85,.1,gt-.075,V+.013,e),e.add(o(1.7,.008,.012,0,gt-.068,V+.006,i.brass),o(1.7,.008,.012,0,.094,V+.006,i.brass)),p(0,T(Y),2.14,.95);let Et=new ne;Et.position.set(-.56,gt,-.03),Et.rotation.y=.14,e.add(Et),Et.add(o(.36,.012,.23,0,.006,0,i.walnut),o(.335,.004,.205,0,.0135,0,i.leather));for(let it of[-1,1])Et.add(o(.36,.02,.008,0,.012,it*.115,i.brass),o(.008,.02,.238,it*.18,.012,0,i.brass));p(0,0,.46,.33,8e-4,Et),[[2,-.085,.05,.25],[0,.085,.055,-.12]].forEach(([it,Tt,At,Ct])=>m.place(it,Et,Tt,.0155,At,Ct));let K=new ne;K.position.set(-.8,gt,-.12),K.rotation.y=.5,e.add(K);{let it=_e(62,10,i.brass,40);it.position.y=.005;let Tt=_e(5,200,i.brass);Tt.position.y=.11;let At=Ot(new vi(.105,.006,12,64),i.brass);At.position.y=.3;let Ct=new qt(new Fi(.104,48),g);Ct.position.set(0,.3,.001);let B=Ot(new Dn(.104,.104,.006,48),i.brass);B.rotation.x=Math.PI/2,B.position.set(0,.3,-.003);let Xt=new ne;Xt.position.y=.3,Xt.rotation.x=-.28;for(let ht of[At,Ct,B])ht.position.y=0,Xt.add(ht);K.add(it,Tt,Xt),p(0,0,.2,.2,8e-4,K)}let _t=-2.05,ot=2.1,Pt=_e(380,26,i.walnut,64);Pt.position.set(_t,.735,ot);let Ut=_e(384,14,i.brass,64);Ut.position.set(_t,.715,ot);let Nt=_e(32,700,i.brass,32);Nt.position.set(_t,.36,ot);let Ht=_e(230,14,i.brass,48);Ht.position.set(_t,.008,ot),e.add(Pt,Ut,Nt,Ht),p(_t,ot,.85,.85),m.place(5,e,_t+.1,.749,ot+.05,1.1),m.place(8,e,_t-.14,.749,ot-.08,1.9);let Wt=(()=>{let it=[];for(let Tt=0;Tt<=28;Tt++){let At=Math.PI*(-.12+1.24*Tt/28);it.push(new U(Math.cos(At)*.285,0,-Math.sin(At)*.27))}return Mi(it,ti(.07,.36,14,.55),{up:[0,1,0]})})();for(let[it,Tt,At]of[[_t+.02,ot-.74,0],[_t+.1,ot+.76,Math.PI+.1]]){let Ct=new ne;Ct.position.set(it,0,Tt),Ct.rotation.y=At,e.add(Ct);let B=Ot(Wt,i.leather);B.position.y=.6;let Xt=Ot(Mi([0,.012,.05,.1,.112].map(ht=>new U(0,ht,0)),ti(.52,.5,32),{up:[0,0,1],scale:ht=>ht<.1||ht>.9?.94:1}),i.leather);Xt.position.y=.37,Ct.add(B,Xt);for(let ht of[-1,1])for(let Kt of[-1,1]){let Rt=Ot(new Dn(.011,.007,.4,12),i.brass);Rt.position.set(ht*.19,.195,Kt*.18),Rt.rotation.set(Kt*.12,0,-ht*.12),Ct.add(Rt)}p(0,0,.72,.72,.002,Ct)}let et=[],mt=(it,Tt,At,Ct,B,Xt)=>{let ht=new sr("#ffead4",At,7,Ct,B,2);ht.position.set(...it),ht.target.position.set(...Tt),ht.userData.dyn=ht.target.userData.dyn=!0,e.add(ht,ht.target),et.push([ht,At]),Xt&&(ht.castShadow=!0,ht.shadow.mapSize.setScalar(t?512:1024),ht.shadow.bias=-6e-4,ht.shadow.normalBias=.008,ht.shadow.radius=5,ht.shadow.camera.near=.4,ht.shadow.camera.far=4.5)},Mt=be.h-.05,It={value:1},xt=(it,Tt,At,Ct,B)=>[it,Tt,At,Math.cos(Ct),Math.cos(Ct*(1-B))];lh(i.walnut,[...[-2.8,-1.2,-.36,.36,1.2,2.8].map(it=>xt([it,Mt,gs+.5],[it,1.1,gs-.02],11,.5,.85)),xt([-be.x+.6,Mt,1.2],[-be.x,1.1,1.2],13,.6,.9),xt([-be.x+.6,Mt,3],[-be.x,1.1,3],13,.6,.9)],It),lh(h,[-1.2,-.36,.36,1.2].map(it=>xt([it,Mt,gs+.5],[it,1.1,gs-.02],11,.5,.85)),It);for(let it of[c,i.leather])lh(it,[xt([-2.05,Mt,2.15],[-2.05,0,2.15],26,.5,.9),xt([1.6,Mt,1.9],[1.6,0,1.9],20,.5,.95),xt([.2,Mt,3.1],[.2,0,3.1],20,.5,.95)],It);mt([.3,Mt,1.05],[-.02,.95,-.02],30,.4,.8,!0),mt([-1.15,Mt,1.75],[-.55,.5,.7],30,.46,.9,!0),e.userData.lamps=it=>{for(let[Tt,At]of et)Tt.intensity=At*it;It.value=it};let te=m.build();return ds(k),ds(z),k.userData.dyn=z.userData.dyn=!0,ds(e),e.add(te),e.userData.look=it=>{k.visible=it.position.z>gs,z.visible=it.position.x>-be.x,te.visible=k.visible},e}function t0(){let i=new ne,t=T(ki.W),e=T(ki.D),n=T(ki.H),s=new on(t,n,e);i.add(new qt(s,new le({color:"#c8102e",transparent:!0,opacity:.13,depthWrite:!1,side:Le})));let r=new er({color:"#c8102e"});return i.add(new nr(new $o(s),r)),i.position.set(0,n/2+.002,gs+e/2+.01),i.children[0].renderOrder=20,i}var kn=(i,t,e)=>Math.exp(-(((i-t)/e)**2)),fn=(i,t,e)=>new U(i,t,e);function ph(i,t,e,n,s){let r=[],o=[],a=[];for(let c=0;c<=s;c++){let h=0,u=null;for(let d=0;d<=n;d++){let f=i(t+(e-t)*d/n,c/s);u&&(h+=u.distanceTo(f)),u=f,r.push(f.x,f.y,f.z),o.push(h,f.y)}}for(let c=0;c<s;c++)for(let h=0;h<n;h++){let u=c*(n+1)+h,d=u+n+1;a.push(u,u+1,d,u+1,d+1,d)}let l=new Se;if(l.setAttribute("position",new Jt(r,3)),l.setAttribute("uv",new Jt(o,2)),l.setIndex(a),l.computeVertexNormals(),e-t>6.2){let c=l.attributes.normal;for(let h=0;h<=s;h++){let u=h*(n+1),d=u+n,f=fn(c.getX(u)+c.getX(d),c.getY(u)+c.getY(d),c.getZ(u)+c.getZ(d)).normalize();c.setXYZ(u,f.x,f.y,f.z),c.setXYZ(d,f.x,f.y,f.z)}}return l}var e0=i=>t=>{let e=0;for(;e<i.length-2&&t>i[e+1][0];)e++;let[n,s]=[i[e],i[e+1]],r=Math.min(1,Math.max(0,(t-n[0])/(s[0]-n[0]))),o=r*r*(3-2*r);return n.slice(1).map((a,l)=>a+(s[l+1]-a)*o)};function n0(i,t){let e=new ne,n=i.env,s=p=>new ge({envMap:n,envMapIntensity:.6,...p}),r=Gi({normal:i.tex.cloth?.normal},.22,{envMap:n,color:"#cfccc5",roughness:.9,envMapIntensity:.55,side:Le,bump:1.1}),o=s({map:xm(),roughness:.95,side:Le}),a=s({color:"#c79f82",roughness:.72,envMapIntensity:.5}),l=s({color:"#141313",roughness:.9}),c=s({color:"#3a2318",roughness:.5}),h=e0([[.06,.215,.185,0],[.5,.195,.16,0],[.92,.185,.145,0],[1.1,.19,.14,.004],[1.28,.212,.128,0],[1.375,.19,.105,-.008],[1.43,.105,.075,-.008],[1.465,.06,.058,0]]);e.add(Ot(ph((p,v)=>{let E=.06+v*1.405,[x,b,M]=h(E),_=Math.max(0,1-E/1.22),y=Math.max(0,1-Math.abs(E-.95)/.45),R=(L,N,O)=>Math.abs(Math.sin(p*L/2+N+O))**.62-.72,A=1+_**1.25*(.15*R(9,.7,E*.55)+.07*R(17,2.1,Math.sin(E*3)*.35))+y*.022*R(11,.3,E*1.9)+.01*Math.sin(p*3+E*9)*Math.min(1,v*4)*(E<1.25?1:.3);return fn(Math.sin(p)*x*A,E,M+Math.cos(p)*b*A)},0,Math.PI*2,220,72),r)),e.add(Ot(ph((p,v)=>fn(Math.sin(p)*(.061-v*.003),1.452+v*.04,Math.cos(p)*(.06-v*.003)),0,Math.PI*2,40,3),r));let u=Ot(new on(.028,.24,.004),r);u.position.set(0,1.3,.121),u.rotation.x=-.1,e.add(u);for(let p=0;p<3;p++){let v=Ot(new nn(.0045,10,8),r);v.position.set(0,1.38-p*.07,.115+p*.007),e.add(v)}for(let p of[-1,1]){let v=[fn(p*.13,1.37,-.008),fn(p*.178,1.335,-.008),fn(p*.212,1.24,-.008),fn(p*.232,1.1,-.005),fn(p*.236,.97,.02),fn(p*.226,.84,.055)],E=new oi(v),x=E.getPoints(64);e.add(Ot(Mi(x,ti(.098,.112,18),{up:[0,0,1],scale:L=>(.45+.55*Math.min(1,L*6))*(1-.22*L)+.05*Math.sin(L*40)*kn(L,.6,.14)+.03*Math.sin(L*62+1)*kn(L,.93,.07)+.03*Math.sin(L*27)*kn(L,.22,.12)}),r));let b=x.at(-1),M=new ne;M.position.copy(b),M.rotation.set(-.42,0,p*.06),e.add(M);let _=Ot(new nn(.04,20,14),a);_.scale.set(.5,1.15,.95),_.position.y=-.035,M.add(_);for(let L=0;L<4;L++){let N=.027-L*.018,O=[.066,.074,.07,.056][L];M.add(Ot(Mi([fn(0,-.068,N),fn(-p*.004,-.068-O*.45,N+.002),fn(-p*.014,-.068-O*.8,N+.004),fn(-p*.024,-.068-O,N+.005)],ti(.0165,.0165,8),{up:[0,0,1],scale:D=>1-.28*D}),a))}M.add(Ot(Mi([fn(0,-.02,.03),fn(-p*.006,-.05,.047),fn(-p*.012,-.078,.05)],ti(.02,.02,8),{up:[1,0,0],scale:L=>1-.25*L}),a));let y=new nn(1,24,14),R=y.attributes.position;for(let L=0;L<R.count;L++)R.setXYZ(L,R.getX(L)*.046*(1-.18*Math.max(0,-R.getZ(L))),Math.max(-.02,R.getY(L)*.045)*(1-.25*Math.max(0,R.getZ(L))),R.getZ(L)*.135);y.computeVertexNormals();let A=Ot(y,c);A.position.set(p*.085,.022,.075),A.rotation.y=p*.12,e.add(A)}let d=new ne;d.position.set(0,1.585,.012),e.add(d);let f=()=>{let p=new nn(1,72,56),v=p.attributes.position;for(let E=0;E<v.count;E++){let x=v.getX(E),b=v.getY(E),M=v.getZ(E),_=Math.max(0,M),y=Math.max(0,-b),R=x*.077*(1-.3*y**1.7),A=b*.115,L=M*(M>0?.093:.1)*(1-.1*y*(M<0?1.6:0)),N=O=>kn(x,0,O)*_;L+=.021*N(.15)*kn(b,-.13,.13)+.011*N(.11)*kn(b,.07,.16)+.006*N(.5)*kn(b,.22,.1)-.009*_*(kn(x,.4,.2)+kn(x,-.4,.2))*kn(b,.06,.13)+.0065*N(.24)*kn(b,-.42,.05)+.006*N(.22)*kn(b,-.53,.05)-.004*N(.3)*kn(b,-.475,.025)+.013*N(.3)*kn(b,-.78,.16),R+=Math.sign(x)*.004*kn(b,-.1,.25)*kn(Math.abs(x),.75,.3)*_,v.setXYZ(E,R,A,L)}return p.computeVertexNormals(),p};d.add(Ot(f(),a));let g=Ot(new Dn(.048,.054,.12,24),a);g.position.set(0,1.475,-.004),e.add(g),t&&(t.position.set(0,.006,.108),t.scale.setScalar(1),d.add(t));let S=e0([[0,.03,.035,0],[.07,.075,.09,0],[.2,.092,.11,0],[.36,.098,.116,-.004],[.55,.118,.126,-.012],[.7,.172,.138,-.016],[.84,.238,.148,-.012],[1,.272,.158,-.012]]),m=.82;e.add(Ot(ph((p,v)=>{let E=(p-Math.PI)/(Math.PI-m),x=Math.max(0,1-Math.abs(E)*1.5),[b,M,_]=S(v),y=1.713-v*(.4+.24*x),R=Math.max(0,v-.3),A=Math.abs(E)**8,L=1+R*(.075*Math.sin(p*9+v*3)+.04*Math.sin(p*17+1))+A*.07*Math.min(1,v*3),N=1-.1*x*Math.max(0,v-.5);return fn(Math.sin(p)*b*L,y+.006*Math.sin(p*5)*R,_+Math.cos(p)*M*L*N-x*v*.015)},m,Math.PI*2-m,110,46),o)),e.add(Ot(ph((p,v)=>{let E=Math.sin(v*Math.PI/2);return fn(Math.sin(p)*.0945*E,1.6325+.0775*Math.cos(v*Math.PI/2),.002+Math.cos(p)*.112*E)},0,Math.PI*2,48,10),o));for(let[p,v]of[[1.647,1],[1.664,.985]]){let E=Ot(Mi(Array.from({length:60},(x,b)=>{let M=b/60*Math.PI*2;return fn(Math.sin(M)*.101*v,p-.007*Math.cos(M),.001+Math.cos(M)*.119*v)}),ti(.016,.015,10),{closed:!0,up:[0,1,0]}),l);e.add(E)}return ds(e)}var An={coated:.006,plain:.08,robe:.8,black:.04,road:.1,scene:1,lampMax:25,shop:500},pn={min:300,max:5e3},bd=["side","ahead"],i0={side:{axis:"x",at:3300,lo:-300,hi:4250},ahead:{axis:"z",at:4400,lo:-3150,hi:3150}},s0=[-775,1750],Ed={...oe,glassTop:oe.fasciaLow,glassTilt:-Math.atan2(oe.lip.z-oe.fasciaLow.z,oe.fasciaLow.y-oe.lip.y)*180/Math.PI},yM=oe.W/2-oe.wall;function vM(i,t){let e=oe.lip,n=oe.fasciaLow,s=n.z-e.z,r=n.y-e.y,o=t.z*r-t.y*s;if(Math.abs(o)<1e-9)return!1;let a=((e.z-i.z)*r-(e.y-i.y)*s)/o,l=((e.z-i.z)*t.y-(e.y-i.y)*t.z)/o;return a>0&&l>0&&l<1&&Math.abs(i.x+t.x*a)<yM}function r0(i,t,e){let n=e.axis,s=(e.at-i[n])/t[n];if(!(s>0))return!1;let r=i.y+t.y*s,o=n==="x"?i.z+t.z*s:i.x+t.x*s;return r>s0[0]&&r<s0[1]&&o>e.lo&&o<e.hi}function c0(i,t,e,n=64){let s=0,r=0,o=0;for(let l=0;l<n;l++)for(let c=0;c<n*2;c++){let h=Math.sqrt((l+.5)/n),u=Math.PI*(c+.5)/n,d=Math.sqrt(1-h*h),f=h*Math.cos(u),g=h*Math.sin(u),S=t?{x:f,y:d,z:g}:{x:f,y:g,z:d};!e&&!vM(i,S)||(s++,r0(i,S,i0.side)&&r++,r0(i,S,i0.ahead)&&o++)}let a=2*n*n;return{all:s/a,side:r/a,ahead:o/a}}var MM=i=>Object.fromEntries(["all",...bd].map(t=>[t,i.reduce((e,n)=>e+n[t],0)/i.length])),mh=Ze(),Md=c0({x:0,y:310,z:180},!1,!0),o0=i=>{let t=MM(i.map(e=>c0(e,!0,!1)));return{shop:t.all/Md.all,side:t.side/Md.side,ahead:t.ahead/Md.ahead}},SM=[.1,.3,.5,.7,.9].flatMap(i=>[-60,0,60].map(t=>({x:t,...He(mh.roadBack,mh.roadFront,i)}))),a0={road:o0(SM),tray:o0([80,130,180].map(i=>({x:0,y:62,z:i})))},l0=(i,t,e)=>{let n=Math.min(t,An.shop);return n*i.shop+(t-n)*i[e]};function bM(i,t){let e=t?oe:Ed,n=0,s=0;for(let r=0;r<=40;r++){let o=fo(i,He(mh.roadBack,mh.roadFront,r/40),e);o.visible&&(n++,o.dark||s++)}return n?s/n:0}function xo({lux:i,facade:t="side",coated:e=!0,recessed:n=!0,auto:s=!0},r){let o=e?An.coated:An.plain,a=bM(r,n),l=(1-o)**2,c=o/Math.PI*(a*i*An.robe+(1-a)*l0(a0.tray,i,t)*An.black),h=l0(a0.road,i,t)*An.road/Math.PI*l,u=An.scene*(s?gh(i):1);return{glass:c,inside:h,total:c+h,scene:u,ratio:(c+h)/u,level:EM((c+h)/u)}}var gh=i=>Math.min(An.lampMax,Math.max(1,i/50));var Sd={clear:.25,fair:1},EM=i=>i<=Sd.clear?"clear":i<=Sd.fair?"fair":"lost";function h0(i,t){let e=0;for(let n=50;n<=2e4&&!(xo({...i,lux:n},t).ratio>Sd.fair);n+=50)e=n;return e}var _s=T(ke.h);function _r(i,t,e,n=.0022){let s=new U(...i),r=new U(...t),o=new qt(new Dn(n/2,n/2,s.distanceTo(r),6),e);return o.position.copy(s).lerp(r,.5),o.quaternion.setFromUnitVectors(new U(0,1,0),r.clone().sub(s).normalize()),o.renderOrder=30,o}function u0(i){let t=[],e=(O,D,k,z="",H=null)=>{let tt=document.createElement("span");tt.className=`tag ${z}`,tt.innerHTML=O,tt.hidden=!0,i.append(tt),t.push({el:tt,pos:new U(...D),set:k,ends:H})},n=new le({color:"#f4f2ec"}),s=new ne,r=new ne,o=T(oe.W/2),a=T(oe.D/2),l=T(oe.H),c=.012,h=(O,D,k,z)=>{let H=new U(...k).multiplyScalar(c),tt=(Y,F)=>[Y[0]+H.x*F,Y[1]+H.y*F,Y[2]+H.z*F];s.add(_r(O,D,n),_r(tt(O,1),tt(O,-1),n),_r(tt(D,1),tt(D,-1),n)),e(z,O.map((Y,F)=>(Y+D[F])/2),"dims","",[new U(...O),new U(...D)])},u=_s+.004,d=a+.022,f=o+.035;h([-o,u,d],[o,u,d],[0,0,1],`<bdi>${oe.W}</bdi> \u0645\u0645`),h([f,u,-a],[f,u,a],[1,0,0],`<bdi>${oe.D}</bdi> \u0645\u0645`),h([-f,_s,a-.12],[-f,_s+l,a-.12],[1,0,0],`<bdi>${oe.H}</bdi> \u0645\u0645`),e(`<bdi>${ki.W/1e3} \xD7 ${ki.D/1e3} \xD7 ${ki.H/1e3}</bdi> \u0645`,[0,T(ki.H)+.03,vd+T(ki.D)],"ghost","warn");let g=Ze(),S=(O,D,k=.1)=>[k,_s+T(D),T(O)];[[-70,116],[8,78],[-203,84],[-146,38],[102,415],[128,372],[150,62],[62,230],[104,464,.19]].forEach(([O,D,k],z)=>e(String(z+1),S(O,D,k),"cut","pin"));let m=(O,[D,k])=>{let[z,H]=zm([D,k]);return[T(O),_s+T(H),T(z)]};[m(40,[-30,2]),m(40,[112,-12]),m(84,[100,-20]),m(-50,[86,-56]),m(94,[-100,-10]),m(-40,[-122,0]),m(73,[112,-54]),[T(-148),_s+T(56),T(-145)],[T(146),_s+T(46),T(-141)],[T(150),_s+T(26),T(0)]].forEach((O,D)=>e(String(D+1),O,"mech","pin"));let p=new le({color:"#fff3d8"}),v=new le({color:"#ff3b30"}),E=O=>[.16,_s+T(O.y),T(O.z)],x=new le({color:"#7fd4e8"}),b=[_r(E(oe.lip),E(oe.fasciaLow),x,.004),_r(E(g.glass.bottom),E(g.glass.top),x,.004)],M=0;function _(O,D=!0){M=T(O),s.position.y=r.position.y=M;for(let H of[...r.children])b.includes(H)||H.geometry.dispose(),r.remove(H);r.add(b[+D]);let k=hr(On.h170,O),z=Os(k);for(let H of[g.roadBack,He(g.roadBack,g.roadFront,.97)]){let tt=fo(k,{z:H.z,y:H.y+2},D?oe:Ed);r.add(_r(E(z),E(H),p,.0026),_r(E(tt.g),E(tt.end),v,.0032))}}_(0);let y=new U,R=new U,A=new U,L=(O,D,k,z)=>!O.ends||(R.copy(O.ends[0]).project(D),A.copy(O.ends[1]).project(D),Math.hypot((R.x-A.x)*k,(R.y-A.y)*z)/2>45);function N(O,D,k,z){s.visible=z.dims,r.visible=z.cut;for(let H of t){y.copy(H.pos),H.set!=="ghost"&&(y.y+=M),y.project(O);let tt=z[H.set]&&y.z<1&&Math.abs(y.x)<.98&&Math.abs(y.y)<.98&&L(H,O,D,k);H.el.hidden=!tt,tt&&(H.el.style.transform=`translate(-50%,-50%) translate(${((y.x+1)/2*D).toFixed(1)}px,${((1-y.y)/2*k).toFixed(1)}px)`)}}return{dims:s,rays:r,update:N,setLift:_}}var xe=0,de=.5,Ba=.5,sn=(i,t)=>[de,0,.24,i,t,0],Td={lensFrame:[[xe,0,.3,0,0,270],sn(0,1100)],back:[[xe,0,.3,0,0,-270],sn(0,1100)],fan:[[xe,.12,.42,0,0,-140],sn(0,1100)],inlet:[[xe,.12,.42,0,0,-140],sn(0,1100)],roof:[[xe,.15,.45,0,200,0],sn(0,1100)],sign:[[xe,.1,.4,0,50,190],sn(0,1100)],sensor:[[xe,.16,.46,0,45,140],sn(0,1100)],signLight:[[xe,.22,.52,0,40,90],sn(0,1100)],lip:[[xe,.15,.45,0,0,170],sn(0,1100)],glass:[[xe,.36,.66,0,20,120],sn(0,1100)],rain:[[xe,.46,.76,0,20,60],sn(0,1100)],apron:[[xe,.4,.7,0,-10,95],sn(0,1100)],side:[[xe,.3,.66,235,0,0],sn(900,0)],ledges:[[xe,.46,.76,170,0,0],sn(900,0)],decks:[[xe,.56,.92,130,70,0],sn(900,0)],backdrop:[[xe,.5,.85,0,50,-100],sn(0,1100)],rearCover:[[xe,.62,.92,0,60,-30],sn(0,1100)],cover:[[xe,.66,.94,0,12,22],sn(0,1100)],base:[[xe,.3,.7,0,-110,0],sn(0,-900)],rails:[[xe,.4,.76,0,-55,0],sn(0,-900)],median:[[de,.12,.36,0,205,0]],tray:[[de,.1,.36,0,-170,0]],psu:[[de,.1,.36,0,-120,0],[de,.36,.56,-85,0,0]],pcb:[[de,.1,.36,0,-120,0],[de,.36,.56,50,0,0]],legs:[[de,.1,.36,0,-105,0]],tension:[[de,.2,.46,185,0,0]],plates:[[de,.22,.48,160,0,0]],layBearings:[[de,.23,.49,145,0,0]],idlerPin:[[de,.23,.49,-138,0,0]],gears:[[de,.28,.55,120,0,0]],motor:[[de,.45,.65,0,-70,0]],motorShaft:[[de,.45,.65,0,-70,0]],bracket:[[de,.45,.65,0,-70,0]],filmMotor:[[de,.5,.7,75,0,0]],belts:[[de,.46,.6,92,0,0],[de,.6,.74,0,125,0],[de,.74,.84,-32,0,0]],filmRoller:[[de,.56,.8,105,0,-25]],spacers:[[de,.6,.84,95,0,0]],bearOut:[[de,.72,.93,113,0,0]],rollers:[[de,.74,.95,102,0,0]],bearIn:[[de,.76,.97,92,0,0]],beds:[[de,.72,.92,102,0,0],[de,.88,1,0,35,0]]},TM=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Rd=i=>{let t=/^(.+)([LR])$/.exec(i);return t&&Td[t[1]]?[Td[t[1]],t[2]==="L"?-1:1]:[Td[i]||[],1]};function Cd(i,t){let[e,n]=Rd(i),s=[0,0,0];for(let[r,o,a,l,c,h]of e){let u=TM((t-r-o*Ba)/((a-o)*Ba));s[0]+=n*l*u,s[1]+=c*u,s[2]+=h*u}return s}function f0(i,t){if(i==="sensorWire")return t<=.02;if(i==="wires"||i==="cords")return t<=de+.03;let e=Rd(i)[0].at(-1);return!(e&&e[0]===de&&e[1]===0&&t>de+e[2]*Ba)}function p0(i,t,e){let n=Rd(i)[0].filter(o=>o[0]===e&&o[1]>0||e===xe&&o[0]===xe);if(!n.length)return e===xe?+(t>.4):+(t>.95);let s=e+n[0][1]*Ba,r=e+n.at(-1)[2]*Ba;return Math.min(1,Math.max(0,(t-s)/(r-s)))}var m0=Ze(),{W:xh,D:fi,H:_h,wall:wM,lip:wd,fasciaLow:xr,fasciaTop:Hs}=oe,Ad=xh/2-wM,yo=m0.glass.bottom,d0=m0.glass.top,xs=(i,t,e,n)=>[[i,e],[t,e],[t,n],[i,n]],Oa=(i,t,e,n)=>[[i.z+e,i.y],[i.z+n,i.y],[t.z+n,t.y],[t.z+e,t.y]],Di=(i,t,e=Ad-1)=>({key:i,x0:-e,x1:e,poly:t}),AM=[1,-1].map(i=>({key:i>0?"decksR":"decksL",x0:i>0?96:-203,x1:i>0?203:-96,poly:xs(-165,70,100,195)})),RT=[...[1,-1].map(i=>({key:i>0?"sideR":"sideL",x0:i>0?Ad+.2:-xh/2,x1:i>0?xh/2:-Ad-.2,poly:[[-fi/2,10],[fi/2,10],[wd.z,wd.y],[xr.z,xr.y],[Hs.z,Hs.y],[-fi/2,_h]]})),Di("back",xs(-fi/2,-fi/2+13,13,_h-13)),Di("roof",xs(-fi/2,Hs.z-12,_h-12,_h)),Di("lip",xs(fi/2-12,fi/2,11,wd.y)),{key:"lip",x0:-45,x1:45,poly:xs(fi/2-24,fi/2-12,30,46)},Di("apron",xs(yo.z+14,fi/2-14,59,61)),Di("apron",xs(yo.z-1,yo.z+1,13,yo.y-1)),Di("glass",Oa(yo,d0,-2,2)),Di("rain",Oa(yo,d0,-15,-7)),Di("sign",Oa(xr,Hs,-8,0)),Di("signLight",Oa({z:xr.z-1,y:xr.y+6},{z:Hs.z+3,y:Hs.y-14},-20,-10),178),{key:"sensor",x0:hi.x-hi.w/2,x1:hi.x+hi.w/2,poly:Oa(He(xr,Hs,hi.up-.14),He(xr,Hs,hi.up+.14),-13,-8.1)},Di("backdrop",xs(-203,-196.5,95,390)),Di("base",xs(-fi/2-2,fi/2+2,3,10),xh/2+2),...AM],yh=[{key:"sign",stage:xe,name:"\u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0645\u0636\u064A\u0626\u0629",at:[-150,478,110]},{key:"signLight",stage:xe,name:"\u0625\u0636\u0627\u0621\u0629 \u0627\u0644\u0644\u0648\u062D\u0629 LED",at:[170,474,95]},{key:"sensor",stage:xe,name:"\u062D\u0633\u0627\u0633 \u0636\u0648\u0621 \u0627\u0644\u0645\u062D\u0644"},{key:"roof",stage:xe,name:"\u0627\u0644\u0633\u0642\u0641"},{key:"sideL",stage:xe,name:"\u062C\u0627\u0646\u0628\u0627\u0646 \u0645\u0646 \u0627\u0644\u062C\u0648\u0632 \u0628\u062D\u0627\u0641\u0629 \u0646\u062D\u0627\u0633\u064A\u0629",at:[-225,400,60]},{key:"glass",stage:xe,name:"\u0632\u062C\u0627\u062C \u0645\u0636\u0627\u062F \u0644\u0644\u0627\u0646\u0639\u0643\u0627\u0633",at:[-160,200,59]},{key:"rain",stage:xe,name:"\u0623\u0644\u0648\u0627\u062D \u062E\u0637\u0648\u0637 \u0627\u0644\u0645\u0637\u0631",at:[180,440,96]},{key:"lensFrame",stage:xe,name:"\u0627\u0644\u0639\u062F\u0633\u062A\u0627\u0646 \u0639\u0644\u0649 \u0633\u0643\u0629 \u0646\u062D\u0627\u0633\u064A\u0629"},{key:"decksR",stage:xe,name:"\u0644\u0648\u062D\u0627 \u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0628\u0627\u0644\u0645\u0628\u0627\u0646\u064A \u0648\u0627\u0644\u0625\u0646\u0627\u0631\u0629"},{key:"backdrop",stage:xe,name:"\u062E\u0644\u0641\u064A\u0629 \u0627\u0644\u0645\u062F\u064A\u0646\u0629",at:[120,240,0]},{key:"belts",piece:"beltsR",stage:xe,name:"\u0648\u062D\u062F\u0629 \u0627\u0644\u0634\u0627\u0631\u0639 \u0627\u0644\u0645\u062A\u062D\u0631\u0643"},{key:"back",stage:xe,name:"\u0644\u0648\u062D \u062E\u0644\u0641\u064A \u0628\u0642\u0641\u0644\u064A \u0631\u0628\u0639 \u0644\u0641\u0629",at:[190,420,-220]},{key:"lip",stage:xe,name:"\u0648\u0627\u062C\u0647\u0629 \u0628\u0623\u0632\u0631\u0627\u0631 \u0627\u0644\u0645\u0634\u0627\u0647\u062F \u0627\u0644\u062B\u0644\u0627\u062B\u0629",at:[36,38,228]},{key:"base",stage:xe,name:"\u0642\u0627\u0639\u062F\u0629 \u0646\u062D\u0627\u0633\u064A\u0629 \u0628\u0623\u0642\u062F\u0627\u0645 \u0645\u0637\u0627\u0637\u064A\u0629",at:[-120,6,226]},{key:"median",stage:de,name:"\u0627\u0644\u062C\u0632\u064A\u0631\u0629 \u0648\u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A"},{key:"beltsL",stage:de,name:"\u0633\u064A\u0631\u0627 \u0627\u0644\u0637\u0631\u064A\u0642"},{key:"bedsR",stage:de,name:"\u0633\u0637\u062D \u0633\u0646\u062F \u0627\u0644\u0633\u064A\u0631"},{key:"rollersR",stage:de,name:"\u0627\u0644\u0628\u0643\u0631\u0627\u062A"},{key:"bearOutL",stage:de,name:"\u0645\u062D\u0627\u0645\u0644 \u0643\u0631\u0648\u064A\u0629"},{key:"gearsR",stage:de,name:"\u062A\u0631\u0648\u0633 \u0646\u0642\u0644 \u0627\u0644\u062D\u0631\u0643\u0629"},{key:"platesL",stage:de,name:"\u0644\u0648\u062D\u0627 \u0627\u0644\u0647\u064A\u0643\u0644"},{key:"tensionR",stage:de,name:"\u0634\u062F\u0651\u0627\u062F \u0627\u0644\u0633\u064A\u0631"},{key:"motor",stage:de,name:"\u0645\u062D\u0631\u0643 \u0627\u0644\u0633\u064A\u0631\u064A\u0646 \u0648\u062D\u0627\u0645\u0644\u0647"},{key:"filmRollerL",stage:de,name:"\u0628\u0643\u0631\u0629 \u063A\u0634\u0627\u0621 \u0627\u0644\u0645\u0637\u0631"},{key:"filmMotor",stage:de,name:"\u0645\u062D\u0631\u0643 \u0627\u0644\u063A\u0634\u0627\u0621"},{key:"psu",stage:de,name:"\u0645\u0632\u0648\u062F \u0627\u0644\u0637\u0627\u0642\u0629"},{key:"pcb",stage:de,name:"\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645"},{key:"tray",stage:de,name:"\u0635\u064A\u0646\u064A\u0629 \u0627\u0644\u0648\u062D\u062F\u0629",at:[-40,24,25]}].map((i,t)=>({...i,n:t+1})),za=[0,.5,1];var Pd="http://www.w3.org/2000/svg";function g0(i,t,e,n){t.updateMatrixWorld(!0);let s=Object.fromEntries(i.list.map(b=>[b.id,b])),r=new U,o=new U,a=b=>b.g.worldToLocal(new xi().setFromObject(b.g).getCenter(new U)),l=new ne,c=new qt(new Te(8,8),new sa({opacity:.2}));c.rotation.x=-Math.PI/2,c.position.y=n,c.receiveShadow=!0,l.add(c),l.visible=!1;let h=[],u=(b,...M)=>{for(let _ of M)h.push({p:s[b],at:new U(..._.map(T)),stage:0})};for(let b of["L","R"]){let M=b==="R"?216:-216;u("side"+b,[M,30,215],[M,490,95],[M,490,-215])}u("roof",[-200,488,80],[200,488,80],[200,488,-205]),u("base",[-215,10,215],[215,10,215],[215,10,-215]),u("sign",[-200,455,115],[200,455,115]),u("glass",[-200,115,42],[200,115,42]),u("lip",[-200,165,213],[200,165,213]),u("back",[195,480,-212],[-195,480,-212]);for(let b of["decksL","decksR"])h.push({p:s[b],at:a(s[b]).setY(T(2)),stage:0});for(let b of[-95,95])h.push({p:s.median,at:new U(0,T(-1),T(b)),stage:1});for(let b of[-195,195])h.push({p:s.tray,at:new U(T(b),T(24),T(30)),stage:1});let d=[Qt.front,Qt.rear,Qt.lay],f=new Float32Array((h.length+d.length)*6),g=new Float32Array((h.length+d.length)*2),S=new Se;S.setAttribute("position",new tn(f,3)),S.setAttribute("lineDistance",new tn(g,1));let m=new nr(S,new oa({color:"#b59a68",dashSize:.009,gapSize:.007}));m.frustumCulled=!1,l.add(m);function p(b){for(let y of i.list){let R=Cd(y.id,b);y.g.position.set(y.home.x+T(R[0]),y.home.y+T(R[1]),y.home.z+T(R[2]))}t.updateMatrixWorld(!0);let M=(y,R,A)=>{f.set([R.x,R.y,R.z,A.x,A.y,A.z],y*6),g[y*2+1]=R.distanceTo(A)};h.forEach((y,R)=>{let A=y.stage===(b>.5?1:0);r.copy(y.at).add(y.p.g.position),o.copy(y.at).add(y.p.home),y.p.g.parent.localToWorld(r),y.p.g.parent.localToWorld(o),M(R,o,A?r:o)});let _=T(Cd("platesR",b)[0]);d.forEach(([y,R],A)=>{r.set(T(88)+_,T(R),T(y)),o.set(-T(88)-_,T(R),T(y)),s.center.g.parent.localToWorld(r),s.center.g.parent.localToWorld(o),_<.002&&r.copy(o),M(h.length+A,o,r)}),S.attributes.position.needsUpdate=S.attributes.lineDistance.needsUpdate=!0}let v=document.createElementNS(Pd,"svg");v.setAttribute("class","leaders"),e.append(v);let E=yh.map(b=>{let M=s[b.piece||b.key],_=document.createElement("span"),y=document.createElementNS(Pd,"path"),R=document.createElementNS(Pd,"circle");return _.className="part",_.hidden=!0,_.innerHTML=`<b>${b.n}</b><span>${b.name}</span>`,e.append(_),R.setAttribute("r",3),v.append(y,R),{...b,p:M,el:_,line:y,dot:R,at:b.at?new U(...b.at.map(T)):a(M),y:null}});function x(b,M,_,y,R,A,L=34){l.visible=R,v.style.display=R?"":"none";let N=M<700,O=[];for(let z of E){let H=R&&z.stage===(y>.5?.5:0)&&p0(z.key,y,z.stage)>.55;H&&(r.copy(z.at),z.p.g.localToWorld(r).project(b),z.sx=(r.x+1)/2*M,z.sy=(1-r.y)/2*_);let tt=H&&Math.abs(r.x)<.99&&Math.abs(r.y)<.99;z.el.hidden=!tt,z.line.style.display=z.dot.style.display=tt&&!N?"":"none",tt?O.push(z):z.y=null}if(!O.length)return;if(N)for(let z=0;z<6;z++)O.forEach((H,tt)=>O.slice(tt+1).forEach(Y=>{let F=Y.sx-H.sx||.1,G=Y.sy-H.sy,Z=Math.hypot(F,G),gt=(24-Z)/2;gt>0&&(H.sx-=F/Z*gt,H.sy-=G/Z*gt,Y.sx+=F/Z*gt,Y.sy+=G/Z*gt)}));if(N){for(let z of O)z.el.style.transform=`translate(${z.sx.toFixed(1)}px,${z.sy.toFixed(1)}px) translate(-50%,-50%)`;return}O.sort((z,H)=>z.sx-H.sx);let D=Math.ceil(O.length/2),k=_-A;[O.slice(0,D),O.slice(D)].forEach((z,H)=>{z.sort((G,Z)=>G.sy-Z.sy);let tt=Math.min(64,(k-L)/Math.max(1,z.length)),Y=z.map(G=>Math.max(L,Math.min(k,G.sy)));for(let G=1;G<Y.length;G++)Y[G]=Math.max(Y[G],Y[G-1]+tt);if(Y.at(-1)-k>0){Y[Y.length-1]=k;for(let G=Y.length-2;G>=0;G--)Y[G]=Math.min(Y[G],Y[G+1]-tt)}z.forEach((G,Z)=>{G.y=G.y===null||G.side!==H?Y[Z]:G.y+(Y[Z]-G.y)*.18,G.side=H;let gt=H?M-18:18,V=H?gt-G.el.offsetWidth-8:gt+G.el.offsetWidth+8,Et=H?V-16:V+16;G.el.style.transform=`translate(${gt}px,${G.y.toFixed(1)}px) translate(${H?"-100%":"0"},-50%)`,G.line.setAttribute("d",`M${V} ${G.y.toFixed(1)}H${Et}L${G.sx.toFixed(1)} ${G.sy.toFixed(1)}`),G.dot.setAttribute("cx",G.sx.toFixed(1)),G.dot.setAttribute("cy",G.sy.toFixed(1))})})}return{group:l,apply:p,update:x,shown:f0}}var ks={gap:Ra,edge:ke.frontZ-oe.D/2,depth:Ra+oe.D/2+ke.frontZ,width:oe.W+150};function RM(i,t){let e=hr(t,i-ke.h),n=em(e),s=Os(e),r=Ze(),o=He(r.roadBack,r.roadFront,.68),a=ih(e),l=Math.abs(Math.atan2(s.y-a.y,s.z-a.z)-a.angle)<.02;return{road:n.road,dark:n.dark,angle:Math.atan2(s.y-o.y-8,s.z-o.z)*180/Math.PI,ok:n.road===1&&n.dark===1&&l}}var Id=i=>Object.fromEntries(Object.entries(On).map(([t,e])=>[t,RM(i,e)])),ys=(()=>{let i=[];for(let t=600;t<=1200;t+=10)Object.values(Id(t)).every(e=>e.ok)&&i.push(t);return{min:i[0],max:i.at(-1)}})(),CM=(i,t)=>xo({lux:i,facade:t},On.h170);function _0({height:i,depth:t,width:e,noon:n,night:s,facade:r}){let o=f=>Math.ceil(f/10),a=Math.ceil(ys.min/10),l=Math.floor(ys.max/10),c={state:"ask",text:"\u064A\u064F\u0642\u0627\u0633 \u0641\u064A \u0627\u0644\u0641\u0631\u0639"},h=f=>({state:"ok",text:f}),u=f=>({state:"fix",text:f}),d=f=>{if(f===null)return c;if(f>pn.max)return u("\u0636\u0648\u0621 \u0642\u0648\u064A \u062C\u062F\u064B\u0627: \u0627\u0628\u062A\u0639\u062F \u0639\u0646 \u0627\u0644\u0648\u0627\u062C\u0647\u0629");let g=CM(f,r||"side").level;return g==="clear"?h("\u0627\u0644\u0645\u0634\u0647\u062F \u0648\u0627\u0636\u062D"):g==="fair"?h("\u0645\u0642\u0628\u0648\u0644\u060C \u0628\u0627\u0647\u062A \u0642\u0644\u064A\u0644\u064B\u0627"):u("\u063A\u064A\u0651\u0631 \u0627\u0644\u0645\u0643\u0627\u0646")};return{height:i===null?c:i<a?u(`\u0623\u0636\u0641 \u0642\u0627\u0639\u062F\u0629 \u0631\u0641\u0639 ${a-i} \u0633\u0645`):i>l?u(`\u0627\u062E\u062A\u0631 \u0637\u0627\u0648\u0644\u0629 \u0623\u062E\u0641\u0636 ${i-l} \u0633\u0645`):h("\u0645\u0646\u0627\u0633\u0628"),depth:t===null?c:t<o(ks.depth)?u(`\u064A\u0646\u0642\u0635 ${o(ks.depth)-t} \u0633\u0645`):h("\u0645\u0646\u0627\u0633\u0628"),width:e===null?c:e<o(ks.width)?u(`\u064A\u0646\u0642\u0635 ${o(ks.width)-e} \u0633\u0645`):h("\u0645\u0646\u0627\u0633\u0628"),noon:d(n),night:d(s),facade:r?h(r==="side"?"\u0623\u0641\u0636\u0644 \u0648\u0636\u0639":"\u0645\u0642\u0628\u0648\u0644\u060C \u0648\u0628\u062C\u0627\u0646\u0628 \u0627\u0644\u0628\u0648\u0643\u0633 \u0623\u0641\u0636\u0644"):c}}var Je=i=>document.querySelector(i),PM=i=>i.replace(/[&<>"]/g,t=>`&#${t.charCodeAt(0)};`),x0=["height","depth","width","noon","night"],IM={h150:"\u0639\u0645\u064A\u0644 \u0637\u0648\u0644\u0647 150 \u0633\u0645",h170:"\u0639\u0645\u064A\u0644 \u0637\u0648\u0644\u0647 170 \u0633\u0645",h185:"\u0639\u0645\u064A\u0644 \u0637\u0648\u0644\u0647 185 \u0633\u0645",chair:"\u0645\u0633\u062A\u062E\u062F\u0645 \u0643\u0631\u0633\u064A \u0645\u062A\u062D\u0631\u0643"},Ld=i=>Math.ceil(i/10),ni=(i,t)=>`<bdi>${i}</bdi> ${t}`;function LM(){let i=(l,c)=>`${l},${-c}`,t=Ze(),e=Os(On.h170),n=-oe.D/2,s=n-Ra,r=ke.frontZ,o=oe,a=(l,c,h,u,d,f,g,S="middle")=>{let m=l===h,p=14;return`<path d="M${i(l,c)}L${i(h,u)}M${m?`${i(l-p,c)}L${i(l+p,c)}M${i(h-p,u)}L${i(h+p,u)}`:`${i(l,c-p)}L${i(l,c+p)}M${i(h,u-p)}L${i(h,u+p)}`}"/><text x="${f}" y="${-g}" text-anchor="${S}">${d}</text>`};return`<svg viewBox="-400 -800 1120 1080" role="img" aria-label="\u0631\u0633\u0645 \u062C\u0627\u0646\u0628\u064A \u0644\u0644\u0628\u0648\u0643\u0633 \u0639\u0644\u0649 \u0627\u0644\u0637\u0627\u0648\u0644\u0629 \u0628\u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A">
    <path class="solid" d="M${i(s,780)}L${i(s,-260)}L${i(s-40,-260)}L${i(s-40,780)}Z"/>
    <path class="solid" d="M${i(s,0)}L${i(r,0)}L${i(r,-45)}L${i(s,-45)}Z"/><path d="M${i(r-30,-45)}L${i(r-30,-150)}l-16 12 32 22 -16 12V250"/>
    <path class="box" d="M${i(n,0)}L${i(o.D/2,0)}L${i(o.lip.z,o.lip.y)}L${i(o.fasciaLow.z,o.fasciaLow.y)}L${i(o.fasciaTop.z,o.H)}L${i(n,o.H)}Z"/>
    <path class="heavy" d="M${i(t.roadBack.z,t.roadBack.y)}L${i(t.roadFront.z,t.roadFront.y)}"/><path class="thin" d="M${i(t.glass.bottom.z,t.glass.bottom.y)}L${i(t.glass.top.z,t.glass.top.y)}"/>
    <path class="see" d="M${i(e.z,e.y)}L${i(t.roadBack.z,t.roadBack.y)}M${i(e.z,e.y)}L${i(t.roadFront.z,t.roadFront.y)}"/><circle cx="${e.z}" cy="${-e.y}" r="13"/><text x="${e.z+20}" y="${-e.y-34}" text-anchor="middle">\u0639\u064A\u0646 \u0627\u0644\u0639\u0645\u064A\u0644</text>
    <g class="dim">${a(n,548,225,548,"\u0627\u0644\u0628\u0648\u0643\u0633 45 \u0633\u0645",0,572)}${a(370,0,370,500,"50 \u0633\u0645",392,235,"end")}${a(s,-95,r,-95,`${Ld(ks.depth)} \u0633\u0645 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644`,-30,-145)}${a(400,-260,400,0,`${Math.ceil(ys.min/10)} \u0625\u0644\u0649 ${Math.floor(ys.max/10)} \u0633\u0645`,422,-145,"end")}</g>
  </svg>`}function y0({snap:i,onToggle:t,start:e}){let n=Je("#brief"),s=Je("#brief-form"),r=Je("#sheet"),o=0,a=d=>{let f=s.elements[d].value.trim();return f===""||!(+f>0)?null:Math.round(+f)},l=()=>({name:s.elements.name.value.trim(),facade:s.elements.place.value||null,...Object.fromEntries(x0.map(d=>[d,a(d)]))});function c(){let d=l(),f=_0(d),g=Object.values(f),S=g.filter(y=>y.state==="ask").length,m=g.filter(y=>y.state==="fix").length,p=[["height","\u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0637\u0627\u0648\u0644\u0629",`\u0645\u0646 ${ni(Math.ceil(ys.min/10),"")}\u0625\u0644\u0649 ${ni(Math.floor(ys.max/10),"\u0633\u0645")}`,"\u0633\u0645"],["depth","\u0639\u0645\u0642 \u0627\u0644\u0637\u0627\u0648\u0644\u0629 \u0645\u0646 \u0627\u0644\u062C\u062F\u0627\u0631",`${ni(Ld(ks.depth),"\u0633\u0645 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644")}`,"\u0633\u0645"],["width","\u0639\u0631\u0636 \u0641\u0627\u0631\u063A \u0639\u0644\u0649 \u0627\u0644\u0637\u0627\u0648\u0644\u0629",`${ni(Ld(ks.width),"\u0633\u0645 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644")}`,"\u0633\u0645"],["noon","\u0636\u0648\u0621 \u0627\u0644\u0645\u0643\u0627\u0646 \u0638\u0647\u0631\u064B\u0627",`\u062D\u062A\u0649 ${ni(pn.max,"\u0644\u0648\u0643\u0633")}`,"\u0644\u0648\u0643\u0633"],["night","\u0636\u0648\u0621 \u0627\u0644\u0645\u0643\u0627\u0646 \u0644\u064A\u0644\u064B\u0627",`\u062D\u062A\u0649 ${ni(pn.max,"\u0644\u0648\u0643\u0633")}`,"\u0644\u0648\u0643\u0633"],["facade","\u0627\u0644\u0648\u0627\u062C\u0647\u0629 \u0627\u0644\u0632\u062C\u0627\u062C\u064A\u0629","\u0628\u062C\u0627\u0646\u0628 \u0627\u0644\u0628\u0648\u0643\u0633 \u0623\u0641\u0636\u0644",""]],v=(y,R)=>(y==="facade"?{side:"\u0628\u062C\u0627\u0646\u0628 \u0627\u0644\u0628\u0648\u0643\u0633",ahead:"\u0645\u0642\u0627\u0628\u0644\u0647\u060C \u062E\u0644\u0641 \u0627\u0644\u0639\u0645\u064A\u0644"}[d.facade]:d[y]!==null&&ni(d[y],R))||'<i class="blank"></i>';Je("#s-name").innerHTML=d.name?PM(d.name):'<i class="blank wide"></i>',Je("#s-date").textContent=new Intl.DateTimeFormat("ar-SA-u-ca-gregory-nu-latn",{dateStyle:"long"}).format(new Date);let E=m?"\u0627\u0644\u0645\u0643\u0627\u0646 \u064A\u062D\u062A\u0627\u062C \u062A\u0639\u062F\u064A\u0644\u064B\u0627 \u0642\u0628\u0644 \u0627\u0644\u062A\u0631\u0643\u064A\u0628":S?"\u0627\u0644\u0642\u064A\u0627\u0633\u0627\u062A \u0644\u0645 \u062A\u0643\u062A\u0645\u0644 \u0628\u0639\u062F":"\u0627\u0644\u0645\u0643\u0627\u0646 \u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u0628\u0648\u0643\u0633",x=y=>y===1?"\u0628\u0646\u062F \u0648\u0627\u062D\u062F":y===2?"\u0628\u0646\u062F\u0627\u0646":y<11?`${y} \u0628\u0646\u0648\u062F`:`${y} \u0628\u0646\u062F\u064B\u0627`;Je("#s-verdict").textContent=E,r.dataset.state=m?"fix":S?"ask":"ok",Je("#s-why").textContent=[m&&`${x(m)} \u0644\u0644\u062A\u0639\u062F\u064A\u0644`,S&&`${x(S)} \u0644\u0644\u0642\u064A\u0627\u0633`].filter(Boolean).join("\u060C ")+(m||S?". \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0641\u064A \u0627\u0644\u062C\u062F\u0648\u0644.":"\u0643\u0644 \u0627\u0644\u0642\u064A\u0627\u0633\u0627\u062A \u0627\u0644\u0645\u062F\u062E\u0644\u0629 \u0636\u0645\u0646 \u0627\u0644\u0645\u0637\u0644\u0648\u0628."),Je("#s-rows").innerHTML=p.map(([y,R,A,L])=>`<tr data-state="${f[y].state}"><th scope="row">${R}</th><td>${A}</td><td>${v(y,L)}</td><td class="res">${f[y].text}</td></tr>`).join("");let b=d.height??ke.h/10,M=f.height.state==="fix"&&b*10<ys.min?ys.min/10-b:0,_=Id((b+M)*10);Je("#s-who-h").innerHTML=`\u0645\u0646 \u064A\u0631\u0649 \u0627\u0644\u0634\u0627\u0631\u0639 \u0639\u0644\u0649 \u0627\u0631\u062A\u0641\u0627\u0639 ${ni(b+M,"\u0633\u0645")}${M?" \u0628\u0639\u062F \u0627\u0644\u0631\u0641\u0639":""}`,Je("#s-who").innerHTML=Object.entries(_).map(([y,R])=>`<tr data-state="${R.ok?"ok":"fix"}"><th scope="row">${IM[y]}</th><td class="res">${R.road===1?"\u0627\u0644\u0637\u0631\u064A\u0642 \u0643\u0627\u0645\u0644":R.road<.02?"\u0644\u0627 \u064A\u0631\u0649 \u0627\u0644\u0637\u0631\u064A\u0642":`${ni(Math.round(R.road*100)+"%","\u0645\u0646 \u0627\u0644\u0637\u0631\u064A\u0642")}`}</td></tr>`).join(""),Je("#s-lamps").innerHTML=[["noon","\u0638\u0647\u0631\u064B\u0627"],["night","\u0644\u064A\u0644\u064B\u0627"]].filter(([y])=>d[y]).map(([y,R])=>`${ni(Math.round(gh(d[y])),"")}${R}`).join("\u060C ")||`\u0645\u0646 ${ni(gh(pn.min),"")}\u0625\u0644\u0649 ${ni(An.lampMax,"")}`}function h(){let d=l(),f=Math.min(pn.max,Math.max(pn.min,d.noon??d.night??An.shop)),g={lux:f,facade:d.facade||"side"};Je("#s-shop").src=i("shop",900,860,g),Je("#s-eye").src=i("eye",900,860,g),Je("#s-eye-note").innerHTML=`\u0645\u0627 \u064A\u0631\u0627\u0647 \u0639\u0645\u064A\u0644 \u0637\u0648\u0644\u0647 ${ni(170,"\u0633\u0645")} \u0639\u0646\u062F ${ni(f,"\u0644\u0648\u0643\u0633")}`}let u=d=>{Je("main").hidden=d,n.hidden=!d,t(d),d?(c(),h(),scrollTo(0,0),Je("#brief-h").focus()):Je("#open-brief").focus()};Je("#s-draw").innerHTML=LM(),s.elements.name.value=e.get("name")||"";for(let d of x0)s.elements[d].value=e.get(d)||"";return["side","ahead"].includes(e.get("place"))&&(s.elements.place.value=e.get("place")),s.addEventListener("submit",d=>d.preventDefault()),s.addEventListener("input",d=>{c(),["noon","night","place"].includes(d.target.name)&&(clearTimeout(o),o=setTimeout(h,350))}),Je("#open-brief").addEventListener("click",()=>u(!0)),Je("#close-brief").addEventListener("click",()=>u(!1)),Je("#print").addEventListener("click",()=>{let d=document.title,f=l();document.title=f.name?`\u0645\u0644\u062E\u0635 \u0627\u0644\u0641\u0631\u0639: ${f.name}`:"\u0645\u0644\u062E\u0635 \u0627\u0644\u0641\u0631\u0639",window.print(),document.title=d}),{open:()=>u(!0)}}var DM=new rr(-1,1,1,-1,0,1),Dd=class extends Se{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}},NM=new Dd,vh=class{constructor(t){this._mesh=new qt(NM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,DM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var UM="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Ha=(i,t,e={})=>new vh(new Un({uniforms:i,vertexShader:UM,fragmentShader:t,depthTest:!1,depthWrite:!1,toneMapped:!1,...e})),qe=(i=null)=>({value:i});function v0(i,{light:t=!1}={}){let e=i.getContext();e.invalidateFramebuffer=()=>{};let n={type:ze,depthBuffer:!1},s=new Ye(4,4,{type:ze,samples:4,stencilBuffer:!0});s.depthTexture=new Ci(4,4,ls,void 0,void 0,void 0,void 0,void 0,void 0,Ii);let r=new Ye(4,4,{depthBuffer:!1}),o=r.clone(),a=t?4:5,l=Array.from({length:a},()=>new Ye(4,4,n)),c=new pt,h=new pt,u=Ha({tDepth:qe(s.depthTexture),P:qe(new he),Pi:qe(new he),px:qe(new pt)},`
    uniform sampler2D tDepth; uniform mat4 P, Pi; uniform vec2 px; varying vec2 vUv;
    vec3 at(vec2 uv){ vec4 p = Pi*vec4(uv*2.-1., texture2D(tDepth,uv).r*2.-1., 1.); return p.xyz/p.w; }
    void main(){
      float d = texture2D(tDepth,vUv).r; if (d >= .99999) { gl_FragColor = vec4(1.); return; }
      vec3 p = at(vUv), l = p-at(vUv-vec2(px.x,0.)), r = at(vUv+vec2(px.x,0.))-p, b = p-at(vUv-vec2(0.,px.y)), t = at(vUv+vec2(0.,px.y))-p;
      vec3 n = normalize(cross(abs(l.z)<abs(r.z)?l:r, abs(b.z)<abs(t.z)?b:t));
      float R = -p.z*.085, turn = fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832, occ = 0.; vec2 s = vec2(P[0][0],P[1][1])*.5*R/-p.z;
      for (int i = 0; i < N; i++) {
        float f = (float(i)+.5)/float(N), a = float(i)*2.39996+turn; vec3 v = at(vUv+vec2(cos(a),sin(a))*s*f)-p; float q = dot(v,v);
        occ += max(0., dot(v,n)/sqrt(q+1e-9)-.1)*max(0., 1.-q/(R*R));
      }
      gl_FragColor = vec4(vec3(clamp(1.-occ*2.5/float(N), 0., 1.)), 1.);
    }`,{defines:{N:t?10:18}}),d=Ha({tAo:qe(),tDepth:qe(s.depthTexture),dir:qe(new pt),near:qe(.04)},`
    uniform sampler2D tAo, tDepth; uniform vec2 dir; uniform float near; varying vec2 vUv;
    float z(vec2 uv){ return near/max(1e-5,1.-texture2D(tDepth,uv).r); }
    void main(){ float c = z(vUv), s = 0., w = 0.; for (int i = -4; i <= 4; i++) { vec2 q = vUv+dir*float(i); float k = exp(-float(i*i)*.09)*max(0., 1.-abs(z(q)-c)/(c*.03)); s += texture2D(tAo,q).r*k; w += k; } gl_FragColor = vec4(vec3(s/max(w,1e-4)), 1.); }`),f=Ha({t:qe(),px:qe(new pt),first:qe(0)},`
    uniform sampler2D t; uniform vec2 px; uniform float first; varying vec2 vUv;
    vec3 f(vec2 o){ vec3 c = min(texture2D(t,vUv+o*px).rgb, vec3(14.)); if (first > .5) { float m = max(c.r,max(c.g,c.b)); c *= max(0., m-1.7)/max(m,1e-4)/(1.+m*.12); } return c; }
    void main(){ gl_FragColor = vec4(f(vec2(0.))*.25+(f(vec2(1.,1.))+f(vec2(-1.,1.))+f(vec2(1.,-1.))+f(vec2(-1.,-1.)))*.125+(f(vec2(2.,0.))+f(vec2(-2.,0.))+f(vec2(0.,2.))+f(vec2(0.,-2.)))*.0625, 1.); }`),g=Ha({t:qe(),px:qe(new pt)},`
    uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
    void main(){ vec3 c = texture2D(t,vUv).rgb*4.; for (int i = -1; i <= 1; i += 2) { float k = float(i); c += (texture2D(t,vUv+vec2(k,0.)*px).rgb+texture2D(t,vUv+vec2(0.,k)*px).rgb)*2.+texture2D(t,vUv+vec2(k,k)*px).rgb+texture2D(t,vUv+vec2(k,-k)*px).rgb; } gl_FragColor = vec4(c/16., 1.); }`,{blending:an,transparent:!0}),S=Ha({t:qe(s.texture),tAo:qe(r.texture),tBloom:qe(l[0].texture),bloom:qe(0),ao:qe(1),clear:qe(0),bg:qe(new jt),bgL:qe(new jt),vig:qe(1),asp:qe(1)},`
    uniform sampler2D t, tAo, tBloom; uniform float bloom, ao, vig, asp, clear; uniform vec3 bg, bgL; varying vec2 vUv;
    void main(){
      vec4 src = texture2D(t,vUv); float al = mix(1., clamp(src.a,0.,1.), clear); vec3 c = src.rgb; float m = max(c.r,max(c.g,c.b));
      float k = mix(1., texture2D(tAo,vUv).r, ao*(1.-smoothstep(.9,2.2,m))); c *= mix(vec3(.2,.12,.085), vec3(1.), k);
      c += texture2D(tBloom,vUv).rgb*bloom;
      vec2 q = (vUv-.5)*vec2(min(1.,asp),1.); c *= 1.-vig*.34*smoothstep(.08,.62,dot(q,q)*1.6);
      vec3 over = c/max(al,.02); gl_FragColor = vec4(over,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #ifdef TONE_MAPPING
      #endif
      gl_FragColor.rgb += (fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/170.;
      if (clear > .5) gl_FragColor = vec4(max(vec3(0.),gl_FragColor.rgb)*max(al,.02), al);
    }`,{toneMapped:!0,blending:as}),m=(E,x)=>{i.setRenderTarget(x),E.render(i)};function p(){i.getDrawingBufferSize(c);let E=c.x,x=c.y;if(s.width!==E||s.height!==x){s.setSize(E,x);let b=Math.ceil(E/2),M=Math.ceil(x/2);r.setSize(b,M),o.setSize(b,M),l.forEach((_,y)=>_.setSize(Math.max(2,E>>y+1),Math.max(2,x>>y+1)))}i.setRenderTarget(s),i.clear()}function v(E,{bloom:x=.5,shade:b=1,vignette:M=1,background:_,clear:y=!1}={}){let R=u.material.uniforms,A=S.material.uniforms;if(h.set(1/r.width,1/r.height),b>0){R.P.value.copy(E.projectionMatrix),R.Pi.value.copy(E.projectionMatrixInverse),R.px.value.copy(h),m(u,r);let L=d.material.uniforms;L.near.value=E.near,L.tAo.value=r.texture,L.dir.value.set(h.x,0),m(d,o),L.tAo.value=o.texture,L.dir.value.set(0,h.y),m(d,r)}if(x>0){let L=f.material.uniforms,N=g.material.uniforms,O=i.autoClear;i.autoClear=!1;let D=s;for(let k of l)L.t.value=D.texture,L.px.value.set(1/D.width,1/D.height),L.first.value=D===s?1:0,m(f,k),D=k;for(let k=a-1;k>0;k--)N.t.value=l[k].texture,N.px.value.set(1/l[k].width,1/l[k].height),m(g,l[k-1]);i.autoClear=O}A.bloom.value=x,A.clear.value=y?1:0,A.ao.value=b,A.vig.value=M,A.asp.value=c.x/c.y,_&&(_.getRGB(A.bg.value,rn),A.bgL.value.copy(_)),m(S,null)}return{begin:p,end:v,target:s}}var M0=pe,S0="directLight.color.r + directLight.color.g + directLight.color.b > 0.";M0.lights_fragment_begin=M0.lights_fragment_begin.replaceAll("RE_Direct( directLight,",`if ( ${S0} ) RE_Direct( directLight,`).replaceAll("( directLight.visible && receiveShadow )",`( receiveShadow && ${S0} )`);var XT=new le({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});var Pe=i=>document.querySelector(i),yn=i=>[...document.querySelectorAll(i)],Wi=matchMedia("(prefers-reduced-motion: reduce)").matches,b0={cars:"\u0645\u0635\u0627\u0628\u064A\u062D \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A \u0648\u062D\u062F\u0647\u0627 \u062A\u0639\u0645\u0644\u060C \u0648\u0628\u0642\u064A\u0629 \u0627\u0644\u0634\u0627\u0631\u0639 \u0645\u0637\u0641\u0623. \u0623\u0648\u0636\u062D \u0645\u0634\u0647\u062F \u0644\u0631\u0624\u064A\u0629 \u0627\u0644\u0648\u0647\u062C.",rain:"\u064A\u0646\u0632\u0644\u0642 \u063A\u0634\u0627\u0621 \u0634\u0641\u0627\u0641 \u0644\u0627\u0645\u0639 \u0641\u0648\u0642 \u0627\u0644\u0637\u0631\u064A\u0642\u060C \u062B\u0645 \u064A\u0636\u064A\u0621 \u0645\u0646 \u062D\u0627\u0641\u062A\u064A\u0647 \u0641\u062A\u0644\u0645\u0639 \u0642\u0637\u0631\u0627\u062A\u0647 \u0648\u062A\u0645\u062A\u062F \u0639\u0644\u064A\u0647 \u0623\u0636\u0648\u0627\u0621 \u0627\u0644\u0633\u064A\u0627\u0631\u0627\u062A. \u0648\u0623\u0644\u0648\u0627\u062D \u0645\u062D\u0641\u0648\u0631\u0629 \u062E\u0644\u0641 \u0627\u0644\u0632\u062C\u0627\u062C \u062A\u0636\u064A\u0621 \u0628\u0627\u0644\u062A\u0646\u0627\u0648\u0628 \u0643\u062E\u0637\u0648\u0637 \u0645\u0637\u0631. \u0644\u0627 \u0645\u0627\u0621 \u062F\u0627\u062E\u0644 \u0627\u0644\u0628\u0648\u0643\u0633.",city:"\u0646\u0648\u0627\u0641\u0630 \u0648\u0645\u062D\u0644\u0627\u062A \u0648\u0623\u0639\u0645\u062F\u0629 \u0625\u0646\u0627\u0631\u0629 \u0648\u0625\u0634\u0627\u0631\u0629 \u0636\u0648\u0626\u064A\u0629. \u0639\u0646\u062F \u0627\u0644\u0623\u062D\u0645\u0631 \u064A\u062A\u0648\u0642\u0641 \u0627\u0644\u0633\u064A\u0631\u060C \u0648\u0639\u0646\u062F \u0627\u0644\u0623\u062E\u0636\u0631 \u064A\u062A\u062D\u0631\u0643."},vn=new URLSearchParams(location.search),Mh=(i,t,e)=>t.includes(vn.get(i))?vn.get(i):e,FM=["shop","front","side","top","eye"],yt={scene:Mh("scene",Object.keys(b0),"cars"),view:Mh("view",FM,"shop"),viewer:Mh("viewer",Object.keys(On),"h170"),speed:Wi?0:.6,lens:0,dims:vn.has("dims"),cut:vn.has("cut"),mech:vn.has("mech"),figure:vn.get("figure")!=="0",ghost:vn.has("ghost"),explode:vn.has("explode"),lift:vn.has("lift"),lux:Math.min(pn.max,Math.max(pn.min,+vn.get("lux")||An.shop)),facade:Mh("facade",bd,"side"),coated:!vn.has("plain"),recessed:!vn.has("flush"),auto:!vn.has("dim")},OM={clear:"\u0627\u0644\u0645\u0634\u0647\u062F \u0648\u0627\u0636\u062D",fair:"\u0627\u0644\u0645\u0634\u0647\u062F \u0628\u0627\u0647\u062A \u0642\u0644\u064A\u0644\u064B\u0627",lost:"\u0636\u0648\u0621 \u0627\u0644\u0645\u062D\u0644 \u064A\u0637\u063A\u0649 \u0639\u0644\u0649 \u0627\u0644\u0645\u0634\u0647\u062F"};async function BM(){let i=Pe("#stage"),t=Pe("#view"),e;try{e=new Kc({canvas:t,antialias:!1,powerPreference:"high-performance"})}catch{Pe("#status").textContent="\u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u0639\u0631\u0636 \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F. \u0627\u0641\u062A\u062D \u0627\u0644\u0635\u0641\u062D\u0629 \u0641\u064A Chrome \u0623\u0648 Safari \u062D\u062F\u064A\u062B.";return}try{await Promise.race([Promise.all([document.fonts.load("600 40px Alexandria","\u0627\u0644\u0642\u064A\u0627\u062F\u0629"),document.fonts.load("600 40px Alexandria","NIGHT")]),new Promise(P=>setTimeout(P,2500))])}catch{}let n=matchMedia("(pointer: coarse)").matches;e.setPixelRatio(Math.min(devicePixelRatio,n?1.5:1.75)),e.toneMapping=ma,e.toneMappingExposure=1.05,e.shadowMap.enabled=!0,e.shadowMap.type=or,e.shadowMap.autoUpdate=!1;let s=new As,r=new As;r.background=new jt("#d9d4cb"),e.autoClear=!1;let[o,a]=await Promise.all([Rm(e),Am()]),l=Cm(o,a),c=new Qe(30,1,.04,30),h=new to("#fff3e2",2.3);h.position.set(.9,4.2,.95),h.target.position.set(0,.9,0),h.castShadow=!0,h.shadow.mapSize.set(n?1024:2048,n?1024:2048),h.shadow.bias=-4e-4,h.shadow.normalBias=.004,h.shadow.radius=4,Object.assign(h.shadow.camera,{left:-1.7,right:1.7,top:1.5,bottom:-1.5,near:.5,far:7});for(let P of[s,r]){let X=P===s?h:h.clone();X!==h&&(X.target=h.target.clone()),P.add(X,X.target)}let u=new da("#a9bede",.22),d=new ha("#fff0df","#b59a80",.62);s.add(u),r.add(d);let f=[s,r].map(P=>{let X=new to("#dfe9ff",0);return X.target.position.set(0,1.1,0),X.castShadow=!0,X.shadow.mapSize.set(1024,1024),X.shadow.bias=-6e-4,X.shadow.normalBias=.006,X.shadow.radius=7,X.shadow.intensity=P===s?1:.6,Object.assign(X.shadow.camera,{left:-1.8,right:1.8,top:1.5,bottom:-1.5,near:.3,far:8}),P.add(X,X.target),X}),g=[s,r].map(P=>P.children.find(X=>X.isDirectionalLight)),S=r.background.clone(),m=new jt("#1a3a2d"),p=Pm(),v=Om(l,p),E=Ym(l,p),x=Jm(l,p,E.group,v.group),b=n0(l,dh(o).one(0)),M=Qm({...l,walnut:l.joinery},n),_=t0();v.group.add(E.group),v.group.position.y=T(ke.h),p.seal();for(let P of p.list)P.kind==="mech"&&P.g.traverse(X=>X.layers.enable(Bs));let y=new qt(new on(.45,.5,.42).translate(0,1.15,-.015),new le({colorWrite:!1,depthWrite:!1}));y.castShadow=!0,r.add(M,b,y),s.add(v.group,_);let R=v0(e,{light:n}),A=Km(E.halos,E.group),L=u0(Pe("#tags")),N={t:0,goal:0},O=g0(p,v.group,Pe("#tags"),T(ke.h-172));s.add(A.group,L.dims,L.rays,O.group);let D=Ze(),k={z:(D.roadBack.z+D.roadFront.z)/2,y:112},z=E.cars[0],H=(oe.lens.d+oe.lens.gap)/2,tt=[H,-H],Y=()=>{let P=ih(hr(On[yt.viewer],yt.lift?hs:0));v.aim(P),tt[0]=z.x*P.ratio+H,tt[1]=z.x*P.ratio-H,v.setStops(...tt)},F=new eh(c,t);Object.assign(F,{enableDamping:!Wi,dampingFactor:.08,enablePan:!1,minDistance:.25,maxDistance:5.5,maxPolarAngle:Math.PI*.52});let G=new U(0,T(ke.h+oe.H/2),0),Z=(P,X,$)=>new U(P,X,$);function gt(){let P=yt.lift?T(hs):0,X=c.aspect,$=(dt,bt,ft,zt,ce=30)=>{let Dt=Math.tan(ce*Math.PI/360),ie=Math.max(zt/2/Dt,ft/2/(Dt*X));return{pos:dt.clone().addScaledVector(bt.normalize(),ie),target:dt,fov:ce}};if(vn.has("cam")){let dt=vn.get("cam").split(",").map(Number);return{pos:Z(dt[0],dt[1],dt[2]),target:Z(dt[3],dt[4],dt[5]),fov:dt[6]||40}}if(yt.explode){let dt=I<700,bt=X>1&&!dt?1.42:1.2,ft=dt?.085:0;return N.goal>.5?$(Z(0,T(ke.h+96)-ft*.5,T(-60)),Z(.5,.42,1),.62*bt,.6+ft):$(Z(0,T(ke.h+270)-ft,T(-10)),Z(.62,.36,1),1.12*bt,1.12+ft*2)}if(yt.view==="eye"){let dt=On[yt.viewer],bt=Z(0,T(ke.h+(yt.lift?138:146))+P,T(k.z-8)),ft=.168;return{pos:Z(0,T(dt.eye),T(dt.z)),target:bt,fov:Math.min(62,2*Math.atan(Math.max(ft/.83,ft/.83/X))*180/Math.PI)}}return yt.ghost?$(Z(0,1.1,0),yt.view==="side"?Z(1,.1,.02):yt.view==="top"?Z(0,1,.02):yt.view==="front"?Z(0,.05,1):Z(.5,.22,1),2.9,2.6):yt.mech?$(Z(0,T(ke.h+62)+P,T(-84)),Z(.7,.66,1),.5,.4):yt.cut?$(Z(0,1.23+P/2,.2),Z(1,.05,.02),1.12,1+P):yt.view==="front"?$(G.clone().setY(G.y+P/2),Z(0,.04,1),.78,.78+P):yt.view==="side"?$(G.clone().setY(G.y+P/2),Z(1,.04,0),.78,.78+P):yt.view==="top"?$(G.clone().setY(G.y+P),Z(0,1,.012),.7,.7):$(Z(-.1,1.13+P/2,.05),Z(.4,.13,1),2.3,1.98,36)}let V=null,Et=0;function K(P=!1){let X=gt();if(F.maxDistance=9,P||Wi){c.position.copy(X.pos),F.target.copy(X.target),c.fov=X.fov,c.updateProjectionMatrix(),V=null,F.update();return}V={t:0,p0:c.position.clone(),t0:F.target.clone(),f0:c.fov,...X}}t.addEventListener("pointerdown",()=>{V=null}),t.addEventListener("wheel",()=>{V=null},{passive:!0});let _t=e.getPixelRatio(),ot=0,Pt=0,Ut=2;function Nt(P){++Pt<40||(ot=ot*.95+P*.05,ot>.0205&&_t>1&&Pt>100&&(_t=Math.max(1,_t-.25),e.setPixelRatio(_t),e.setSize(I,w,!1),Pt=40,ot=.016))}let Ht={},Wt={day:0,shop:1,lamp:1,wash:1,mirror:0},et=xo({lux:An.shop},On.h170);function mt(){let P=hr(On[yt.viewer],yt.lift?hs:0),X=xo(yt,P),$=Math.sqrt(An.shop/yt.lux),dt=(et.scene+et.inside)/(X.scene+X.total)*$**.3;Object.assign(Ht,{day:Math.max(0,1/$-1),shop:Math.min(1,1/$),lamp:X.scene/et.scene*dt,wash:(X.inside/et.inside*dt)**1.25,mirror:(yt.coated?An.coated:An.plain)*3.8*dt/$});for(let zt of f)zt.position.copy(yt.facade==="side"?Z(3.3,2,1.7):Z(.9,2,4.4));let bt=zt=>zt<.095?zt.toFixed(2):zt<9.95?zt.toFixed(1):String(Math.round(zt)),ft=h0(yt,P);Pe("#lux").value=Math.round(Math.log(yt.lux/pn.min)/Math.log(pn.max/pn.min)*100),Pe("#lux-out").innerHTML=`<bdi>${yt.lux}</bdi> \u0644\u0648\u0643\u0633`,Pe("#lux").setAttribute("aria-valuetext",`${yt.lux} \u0644\u0648\u0643\u0633`),Pe("#verdict").textContent=OM[X.level],Pe("#lab").dataset.level=X.level,Pe("#v-scene").textContent=bt(X.scene),Pe("#v-inside").textContent=bt(X.inside),Pe("#v-glass").textContent=bt(X.glass),Pe("#cause").textContent=X.level==="clear"?"":X.glass>X.inside?"\u0627\u0644\u0633\u0628\u0628 \u0627\u0644\u0623\u0643\u0628\u0631: \u0627\u0646\u0639\u0643\u0627\u0633 \u0627\u0644\u0645\u062D\u0644 \u0648\u0627\u0644\u0639\u0645\u064A\u0644 \u0641\u064A \u0627\u0644\u0632\u062C\u0627\u062C.":"\u0627\u0644\u0633\u0628\u0628 \u0627\u0644\u0623\u0643\u0628\u0631: \u0636\u0648\u0621 \u064A\u062F\u062E\u0644 \u0645\u0646 \u0641\u062A\u062D\u0629 \u0627\u0644\u0628\u0648\u0643\u0633 \u0648\u064A\u0636\u064A\u0621 \u0627\u0644\u0637\u0631\u064A\u0642.",Pe("#max").innerHTML=ft>=pn.max?"\u0628\u0647\u0630\u0627 \u0627\u0644\u0625\u0639\u062F\u0627\u062F \u064A\u0628\u0642\u0649 \u0627\u0644\u0645\u0634\u0647\u062F \u0645\u0642\u0628\u0648\u0644\u064B\u0627 \u0641\u064A \u0643\u0627\u0645\u0644 \u0627\u0644\u0645\u062F\u0649.":ft<pn.min?"\u0628\u0647\u0630\u0627 \u0627\u0644\u0625\u0639\u062F\u0627\u062F \u0644\u0627 \u064A\u0635\u0644\u062D \u0627\u0644\u0645\u0634\u0647\u062F \u062D\u062A\u0649 \u0641\u064A \u0625\u0636\u0627\u0621\u0629 \u062E\u0627\u0641\u062A\u0629.":`\u0628\u0647\u0630\u0627 \u0627\u0644\u0625\u0639\u062F\u0627\u062F \u064A\u0628\u0642\u0649 \u0627\u0644\u0645\u0634\u0647\u062F \u0645\u0642\u0628\u0648\u0644\u064B\u0627 \u062D\u062A\u0649 <bdi>${ft}</bdi> \u0644\u0648\u0643\u0633.`,yn("[name=facade]").forEach(zt=>{zt.checked=zt.value===yt.facade}),yn("[data-lab]").forEach(zt=>{zt.checked=yt[zt.dataset.lab]})}function Mt(P){let X=Wi?1:1-Math.exp(-P*7);for(let dt in Wt)Wt[dt]+=(Ht[dt]-Wt[dt])*X;let $=yt.explode;d.intensity=.62*Wt.shop+.4*Wt.day,M.userData.lamps(Wt.shop),d.color.set("#ffeedd").lerp(It,Math.min(1,Wt.day*.5)),u.intensity=$?.8:.22*Wt.wash,g[0].intensity=$?1.7:2.3*Wt.shop,g[1].intensity=1.15*Wt.shop;for(let dt of f)dt.intensity=$?0:1.1*Wt.day;f[0].shadow.intensity=$?0:1,M.userData.daylight(yt.facade,Math.min(1,Wt.day*1.4)),v.reflection.gain(Wt.mirror)}let It=new jt("#e6eeff"),xt=[A.group,E.group,L.dims,L.rays,_,O.group,...v.rain];function te(){let P=!yt.explode&&!yt.mech&&!(yt.coated&&yt.recessed);if(v.reflection.quad.visible=!1,!P)return;let X=xt.map(dt=>dt.visible),$=b.visible;xt.forEach(dt=>{dt.visible=!1}),yt.view==="eye"&&(b.visible=!0),v.reflection.render(e,c,I*Math.min(_t,1.5)/1.5,w*Math.min(_t,1.5)/1.5,dt=>{M.userData.look(dt),e.render(r,dt),e.render(s,dt)}),xt.forEach((dt,bt)=>{dt.visible=X[bt]}),b.visible=$}function it(){let P=new Set(["sideR","decksR","platesR","layBearingsR","ledgesR"]);for(let $ of p.list)$.g.visible=yt.explode?O.shown($.id,N.t):yt.mech?$.kind==="mech"||$.kind==="base":!(yt.cut&&P.has($.id));x.clear(yt.mech),A.group.visible=!yt.mech&&!yt.explode,M.visible=!yt.explode,r.background=yt.explode?m:S,_.visible=yt.ghost;let X=yt.lift?hs:0;if(v.group.position.y=T(ke.h+X),v.riser.visible=yt.lift,y.position.y=T(X),L.setLift(X,yt.recessed),v.setGlass(yt.recessed||yt.explode),mt(),Y(),b.visible=yt.view!=="eye"&&!yt.mech&&!yt.explode&&(yt.figure||yt.cut),yt.cut)b.position.set(0,0,T(On.h170.z)+.09),b.rotation.y=Math.PI;else if(yt.view==="eye"){let $=On[yt.viewer];b.position.set(0,T($.eye-On.h170.eye),T($.z)+.09),b.rotation.y=Math.PI}else b.position.set(-.56,0,.74),b.rotation.y=Math.PI-.62;i.classList.toggle("paper",yt.explode),Pe("#explode-bar").hidden=Pe("#explode-list").hidden=!yt.explode,Pe("#explode").textContent=yt.explode?"\u0627\u0631\u062C\u0639 \u0625\u0644\u0649 \u0627\u0644\u0641\u0631\u0639":"\u0641\u0643\u0651\u0643 \u0627\u0644\u062C\u0647\u0627\u0632 \u0642\u0637\u0639\u0629 \u0642\u0637\u0639\u0629",Pe("#scene-note").textContent=b0[yt.scene],v.setScene(yt.scene),Pe("#eye-tools").hidden=yt.view!=="eye",Pe("#legend").hidden=!yt.cut,Pe("#mech-legend").hidden=!yt.mech,yn("[name=scene]").forEach($=>{$.checked=$.value===yt.scene}),yn("[name=viewer]").forEach($=>{$.checked=$.value===yt.viewer}),yn("[data-view]").forEach($=>$.setAttribute("aria-pressed",String($.dataset.view===yt.view&&!yt.cut&&!yt.mech&&!yt.explode))),yn("[data-show]").forEach($=>{$.checked=yt[$.dataset.show]}),Ut=2}yn("[name=scene]").forEach(P=>P.addEventListener("change",()=>{yt.scene=P.value,Et=1,it()})),yn("[name=viewer]").forEach(P=>P.addEventListener("change",()=>{yt.viewer=P.value,it(),K()}));let Tt=Pe("#explode-range"),At=P=>{if(Wi){P();return}t.style.opacity=0,setTimeout(()=>{P(),t.style.opacity=1},190)};function Ct(P){N.t=P,O.apply(P),Tt.value=Math.round(P*1e3),Tt.setAttribute("aria-valuetext",P<.005?"\u0645\u062C\u0645\u0651\u0639":P<=.5?"\u062A\u0641\u0643\u064A\u0643 \u0627\u0644\u0635\u0646\u062F\u0648\u0642":"\u062A\u0641\u0643\u064A\u0643 \u0627\u0644\u0622\u0644\u064A\u0629");for(let X of p.list)X.g.visible=O.shown(X.id,P);Ut=2,yn("[data-stop]").forEach(X=>X.setAttribute("aria-pressed",String(Math.abs(za[X.dataset.stop]-P)<.004))),yn("#explode-list ol").forEach((X,$)=>{X.hidden=$!==(P>.5?1:0)})}let B=P=>{let X=N.goal>.5;N.goal=P,P>.5!==X&&K()};function Xt(){yt.explode&&(yt.explode=!1,N.goal=0,Ct(0))}for(let P of yh){let X=document.createElement("li");X.textContent=P.name,X.value=P.n,yn("#explode-list ol")[P.stage?1:0].append(X)}Pe("#explode").addEventListener("click",()=>At(()=>{if(yt.explode){Xt(),yt.view="shop",it(),K(!0);return}Object.assign(yt,{explode:!0,view:"shop",cut:!1,mech:!1,ghost:!1,dims:!1,lift:!1}),N.goal=0,Ct(0),it(),K(!0),B(za[1]),Wi&&Ct(za[1])})),yn("[data-stop]").forEach(P=>P.addEventListener("click",()=>{B(za[P.dataset.stop]),Wi&&Ct(N.goal)})),Tt.addEventListener("input",()=>{B(Tt.value/1e3),Ct(Tt.value/1e3)}),yn("[data-view]").forEach(P=>P.addEventListener("click",()=>{Xt(),yt.view=P.dataset.view,yt.cut=yt.mech=!1,yt.view==="eye"&&(yt.ghost=!1),it(),K()})),yn("[data-show]").forEach(P=>P.addEventListener("change",()=>{let X=yt.explode;Xt(),yt[P.dataset.show]=P.checked;let $=P.dataset.show,dt=["cut","mech","ghost"];if(dt.includes($)&&P.checked){for(let ft of dt)ft!==$&&(yt[ft]=!1);$!=="ghost"&&(yt.dims=!1),yt.view==="eye"&&(yt.view="shop")}let bt=$==="dims"&&P.checked&&(yt.cut||yt.mech);bt&&(yt.cut=yt.mech=!1),it(),(bt||dt.includes($)||$==="lift"||X)&&K()})),Pe("#lux").addEventListener("input",P=>{let X=pn.min*(pn.max/pn.min)**(P.target.value/100),$=X<1e3?50:100;yt.lux=Math.round(X/$)*$,mt()}),yn("[name=facade]").forEach(P=>P.addEventListener("change",()=>{yt.facade=P.value,it()})),yn("[data-lab]").forEach(P=>P.addEventListener("change",()=>{yt[P.dataset.lab]=P.checked,it()}));let ht=Pe("#speed"),Kt=yn("[name=lens]");ht.value=yt.speed*100;let Rt=()=>{Pe("#speed-out").textContent=+ht.value?`${ht.value}%`:"\u0645\u062A\u0648\u0642\u0641"};ht.addEventListener("input",()=>{yt.speed=ht.value/100,Rt()}),Rt();let lt=P=>{yt.lens=P,Kt.forEach(X=>{X.checked=+X.value===P})};Kt.forEach(P=>P.addEventListener("change",()=>{clearTimeout(ct),lt(+P.value)}));let ct=0,wt=()=>{clearTimeout(ct),lt(0),!Wi&&yt.view==="eye"&&(ct=setTimeout(()=>lt(1),3200))};yn("[data-view]").forEach(P=>P.addEventListener("click",wt)),wt();let I=0,w=0,W=()=>{I=i.clientWidth,w=i.clientHeight,!(!I||!w)&&(e.setSize(I,w,!1),c.aspect=I/w,c.updateProjectionMatrix(),K(!0))};yt.explode&&(N.goal=Math.min(1,+vn.get("explode")||.5),Ct(N.goal)),new ResizeObserver(W).observe(i),it(),W();let st=performance.now(),J=tt[0];function St(P){let X=Math.min(.05,(P-st)/1e3);if(st=P,V){V.t=Math.min(1,V.t+X/.95);let bt=V.t<.5?4*V.t**3:1-(-2*V.t+2)**3/2;c.position.lerpVectors(V.p0,V.pos,bt),F.target.lerpVectors(V.t0,V.target,bt),c.fov=V.f0+(V.fov-V.f0)*bt,c.updateProjectionMatrix(),V.t===1&&(V=null)}if(F.update(),J+=(tt[0]+(tt[1]-tt[0])*yt.lens-J)*(Wi?1:1-Math.exp(-X*12)),v.holder.position.x=T(J),yt.explode&&N.t!==N.goal){let bt=N.t+(N.goal>N.t?1e-6:-1e-6)>.5?.085:.13,ft=N.goal-N.t;Ct(Math.abs(ft)<=bt*X?N.goal:N.t+Math.sign(ft)*bt*X)}Mt(X);let $=E.update(X,{scene:yt.scene,speed:yt.speed,power:yt.explode?Math.max(0,1-N.t*12):1,gain:yt.explode?1:P.lamp});x.update(X,$.v,$.w.film),E.wet.getReflectionCamera(c).layers.set(1),v.setRain(yt.explode?0:$.w.rain,P/1e3,Wi),Et=Math.max(0,Et-X*3.4),v.setScene(yt.scene,Math.sin(Math.min(1,Et)*Math.PI)),s.updateMatrixWorld(),A.update(c,$.lvl,$.w.rain),L.update(c,I,w,yt),O.update(c,I,w,N.t,yt.explode,120),te(),M.userData.look(c);let dt=Ut>0;if(dt&&Ut--,M.visible&&yt.view!=="eye"&&c.position.y<4){let bt=[A.group,L.dims,L.rays,_].map(ft=>[ft,ft.visible]);bt.forEach(([ft])=>{ft.visible=!1}),M.userData.floor.render(e,c,I,w,0,ft=>{M.userData.look(ft),e.render(r,ft)}),bt.forEach(([ft,zt])=>{ft.visible=zt}),M.userData.look(c)}if(M.visible&&yt.view!=="eye"){let bt=xt.map(ft=>ft.visible);xt.forEach(ft=>{ft.visible=!1}),M.userData.counter.render(e,c,I,w,T(ke.h),ft=>{M.userData.look(ft),e.render(r,ft),e.render(s,ft)}),xt.forEach((ft,zt)=>{ft.visible=bt[zt]}),M.userData.look(c)}R.begin(),e.shadowMap.needsUpdate=dt,e.render(r,c),e.shadowMap.needsUpdate=dt,e.render(s,c),R.end(c,{bloom:yt.view==="eye"||yt.explode?0:.5,vignette:yt.explode?0:1,background:r.background}),Nt(X)}function ut(P,X,$,dt){let bt={...yt},ft=[c.position.clone(),F.target.clone(),c.fov],zt=()=>{it(),Object.assign(Wt,Ht),J=tt[0]+(tt[1]-tt[0])*yt.lens,E.update(3,{scene:yt.scene,speed:0})};Object.assign(yt,{scene:"city",view:P,viewer:"h170",lens:0,dims:!1,cut:!1,mech:!1,ghost:!1,lift:!1,figure:!0,coated:!0,recessed:!0,auto:!0,...dt}),zt(),e.setPixelRatio(1),I=X,w=$,e.setSize(X,$,!1),c.aspect=X/$,K(!0),st=performance.now(),St(st);let ce=t.toDataURL("image/jpeg",.9);return Object.assign(yt,bt),zt(),e.setPixelRatio(_t),W(),c.position.copy(ft[0]),F.target.copy(ft[1]),c.fov=ft[2],c.updateProjectionMatrix(),ce}let j=!1,rt=y0({snap:ut,start:vn,onToggle:P=>{P&&yt.explode&&(Xt(),it()),j=P,st=performance.now(),Lt()}}),Lt=()=>e.setAnimationLoop(document.hidden||j?null:P=>St(P));document.addEventListener("visibilitychange",()=>{st=performance.now(),Lt()}),Lt(),Pe("#status").hidden=!0,document.documentElement.dataset.ready="1",vn.has("brief")&&rt.open()}BM().catch(i=>{console.error(i),Pe("#status").hidden=!1,Pe("#status").textContent="\u062A\u0639\u0630\u0651\u0631 \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0645\u062C\u0633\u0651\u0645. \u0623\u0639\u062F \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0635\u0641\u062D\u0629."});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
