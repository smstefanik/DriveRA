(()=>{var yd=0,gu=1,vd=2;var xu=1,Md=2,Bi=3,Qi=0,on=1,De=2,ss=0,Hs=1,js=2,_u=3,yu=4,bd=5,vs=100,Sd=101,Td=102,wd=103,Ad=104,Ed=200,Rd=201,Cd=202,Id=203,Cl=204,Il=205,Pd=206,Ld=207,Dd=208,Ud=209,Nd=210,Fd=211,Bd=212,Od=213,zd=214,ec=0,nc=1,ic=2,Ws=3,sc=4,rc=5,oc=6,ac=7,lc=0,kd=1,Vd=2,rs=0,Gd=1,Hd=2,Wd=3,Xd=4,qd=5,Yd=6,Zd=7;var vu=300,Qs=301,tr=302,cc=303,hc=304,Ea=306,_n=1e3,ys=1001,Pl=1002,Pn=1003,Jd=1004;var Ra=1005;var mi=1006,uc=1007;var Ss=1008;var Si=1009,Mu=1010,bu=1011,io=1012,fc=1013,Ts=1014,Ti=1015,so=1016,dc=1017,pc=1018,ro=1020,Su=35902,Tu=35899,wu=1021,Au=1022,ei=1023,Hr=1026,oo=1027,mc=1028,gc=1029,Eu=1030,xc=1031;var _c=1033,Ca=33776,Ia=33777,Pa=33778,La=33779,yc=35840,vc=35841,Mc=35842,bc=35843,Sc=36196,Tc=37492,wc=37496,Ac=37808,Ec=37809,Rc=37810,Cc=37811,Ic=37812,Pc=37813,Lc=37814,Dc=37815,Uc=37816,Nc=37817,Fc=37818,Bc=37819,Oc=37820,zc=37821,kc=36492,Vc=36494,Gc=36495,Hc=36283,Wc=36284,Xc=36285,qc=36286;var Zo=2300,Ll=2301,Rl=2302,su=2400,ru=2401,ou=2402;var $d=3200,Kd=3201;var Yc=0,jd=1,os="",wn="srgb",Xs="srgb-linear",Jo="linear",Fe="srgb";var Gs=7680;var au=519,Qd=512,t0=513,e0=514,Ru=515,n0=516,i0=517,s0=518,r0=519,Dl=35044,Cu=35048;var Iu="300 es",pi=2e3,$o=2001;var ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hf=1234567,Wo=Math.PI/180,qs=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function Pu(i,t){return(i%t+t)%t}function Mm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function bm(i,t,e){return i!==t?(e-i)/(t-i):0}function Xo(i,t,e){return(1-e)*i+e*t}function Sm(i,t,e,n){return Xo(i,t,1-Math.exp(-e*n))}function Tm(i,t=1){return t-Math.abs(Pu(i,t*2)-t)}function wm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Am(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Em(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Rm(i,t){return i+Math.random()*(t-i)}function Cm(i){return i*(.5-Math.random())}function Im(i){i!==void 0&&(Hf=i);let t=Hf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pm(i){return i*Wo}function Lm(i){return i*qs}function Dm(i){return(i&i-1)===0&&i!==0}function Um(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function di(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ws={DEG2RAD:Wo,RAD2DEG:qs,generateUUID:Di,clamp:ve,euclideanModulo:Pu,mapLinear:Mm,inverseLerp:bm,lerp:Xo,damp:Sm,pingpong:Tm,smoothstep:wm,smootherstep:Am,randInt:Em,randFloat:Rm,randFloatSpread:Cm,seededRandom:Im,degToRad:Pm,radToDeg:Lm,isPowerOfTwo:Dm,ceilPowerOfTwo:Um,floorPowerOfTwo:Nm,setQuaternionFromProperEuler:Fm,normalize:Ne,denormalize:di},_t=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},es=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==p){let m=1-a,g=l*f+c*d+h*p+u*x,y=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let S=Math.sqrt(_),A=Math.atan2(S,g*y);m=Math.sin(m*A)/S,a=Math.sin(a*A)/S}let M=a*y;if(l=l*m+f*M,c=c*m+d*M,h=h*m+p*M,u=u*m+x*M,m===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lh.copy(this).projectOnVector(t),this.sub(Lh)}reflect(t){return this.sub(Lh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lh=new U,Wf=new es,ge=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],y=s[1],_=s[4],M=s[7],S=s[2],A=s[5],b=s[8];return r[0]=o*x+a*y+l*S,r[3]=o*m+a*_+l*A,r[6]=o*g+a*M+l*b,r[1]=c*x+h*y+u*S,r[4]=c*m+h*_+u*A,r[7]=c*g+h*M+u*b,r[2]=f*x+d*y+p*S,r[5]=f*m+d*_+p*A,r[8]=f*g+d*M+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Dh.makeScale(t,e)),this}rotate(t){return this.premultiply(Dh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Dh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dh=new ge;function Lu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function o0(){let i=Ko("canvas");return i.style.display="block",i}var Xf={};function Wr(i){i in Xf||(Xf[i]=!0,console.warn(i))}function a0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var qf=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yf=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bm(){let i={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Fe&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Fe&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?Jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xs]:{primaries:t,whitePoint:n,transfer:Jo,toXYZ:qf,fromXYZ:Yf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:qf,fromXYZ:Yf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),i}var Re=Bm();function ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Tr,Ul=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Tr===void 0&&(Tr=Ko("canvas")),Tr.width=t.width,Tr.height=t.height;let s=Tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Tr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ko("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ji(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ji(e[n]/255)*255):e[n]=ji(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Om=0,Xr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Di(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uh(s[o].image)):r.push(Uh(s[o]))}else r=Uh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Uh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ul.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zm=0,Nh=new U,An=class i extends ts{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ys,s=ys,r=mi,o=Ss,a=ei,l=Si,c=i.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Di(),this.name="",this.source=new Xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Nh).x}get height(){return this.source.getSize(Nh).y}get depth(){return this.source.getSize(Nh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _n:t.x=t.x-Math.floor(t.x);break;case ys:t.x=t.x<0?0:1;break;case Pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _n:t.y=t.y-Math.floor(t.y);break;case ys:t.y=t.y<0?0:1;break;case Pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=vu;An.DEFAULT_ANISOTROPY=1;var Ke=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(d+1)/2,S=(g+1)/2,A=(h+f)/4,b=(u+x)/4,w=(p+m)/4;return _>M&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=A/n,r=b/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=b/r,s=w/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nl=class extends ts{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new An(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:mi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Nl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},jo=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fl=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ui=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),el.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),el.copy(n.boundingBox)),el.applyMatrix4(t.matrixWorld),this.union(el)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Uo),nl.subVectors(this.max,Uo),wr.subVectors(t.a,Uo),Ar.subVectors(t.b,Uo),Er.subVectors(t.c,Uo),ds.subVectors(Ar,wr),ps.subVectors(Er,Ar),Os.subVectors(wr,Er);let e=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-Os.z,Os.y,ds.z,0,-ds.x,ps.z,0,-ps.x,Os.z,0,-Os.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-Os.y,Os.x,0];return!Fh(e,wr,Ar,Er,nl)||(e=[1,0,0,0,1,0,0,0,1],!Fh(e,wr,Ar,Er,nl))?!1:(il.crossVectors(ds,ps),e=[il.x,il.y,il.z],Fh(e,wr,Ar,Er,nl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qi=[new U,new U,new U,new U,new U,new U,new U,new U],hi=new U,el=new Ui,wr=new U,Ar=new U,Er=new U,ds=new U,ps=new U,Os=new U,Uo=new U,nl=new U,il=new U,zs=new U;function Fh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){zs.fromArray(i,r);let a=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),l=t.dot(zs),c=e.dot(zs),h=n.dot(zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var km=new Ui,No=new U,Bh=new U,gi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):km.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;No.subVectors(t,this.center);let e=No.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(No,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(No.copy(t.center).add(Bh)),this.expandByPoint(No.copy(t.center).sub(Bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yi=new U,Oh=new U,sl=new U,ms=new U,zh=new U,rl=new U,kh=new U,Qo=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yi.copy(this.origin).addScaledVector(this.direction,e),Yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oh.copy(t).add(e).multiplyScalar(.5),sl.copy(e).sub(t).normalize(),ms.copy(this.origin).sub(Oh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(sl),a=ms.dot(this.direction),l=-ms.dot(sl),c=ms.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oh).addScaledVector(sl,f),d}intersectSphere(t,e){Yi.subVectors(t.center,this.origin);let n=Yi.dot(this.direction),s=Yi.dot(Yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yi)!==null}intersectTriangle(t,e,n,s,r){zh.subVectors(e,t),rl.subVectors(n,t),kh.crossVectors(zh,rl);let o=this.direction.dot(kh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ms.subVectors(this.origin,t);let l=a*this.direction.dot(rl.crossVectors(ms,rl));if(l<0)return null;let c=a*this.direction.dot(zh.cross(ms));if(c<0||l+c>o)return null;let h=-a*ms.dot(kh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,p,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Rr.setFromMatrixColumn(t,0).length(),r=1/Rr.setFromMatrixColumn(t,1).length(),o=1/Rr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vm,t,Gm)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),gs.crossVectors(n,Fn),gs.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),gs.crossVectors(n,Fn)),gs.normalize(),ol.crossVectors(Fn,gs),s[0]=gs.x,s[4]=ol.x,s[8]=Fn.x,s[1]=gs.y,s[5]=ol.y,s[9]=Fn.y,s[2]=gs.z,s[6]=ol.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],_=n[7],M=n[11],S=n[15],A=s[0],b=s[4],w=s[8],v=s[12],T=s[1],R=s[5],L=s[9],D=s[13],N=s[2],V=s[6],O=s[10],F=s[14],k=s[3],Y=s[7],it=s[11],ot=s[15];return r[0]=o*A+a*T+l*N+c*k,r[4]=o*b+a*R+l*V+c*Y,r[8]=o*w+a*L+l*O+c*it,r[12]=o*v+a*D+l*F+c*ot,r[1]=h*A+u*T+f*N+d*k,r[5]=h*b+u*R+f*V+d*Y,r[9]=h*w+u*L+f*O+d*it,r[13]=h*v+u*D+f*F+d*ot,r[2]=p*A+x*T+m*N+g*k,r[6]=p*b+x*R+m*V+g*Y,r[10]=p*w+x*L+m*O+g*it,r[14]=p*v+x*D+m*F+g*ot,r[3]=y*A+_*T+M*N+S*k,r[7]=y*b+_*R+M*V+S*Y,r[11]=y*w+_*L+M*O+S*it,r[15]=y*v+_*D+M*F+S*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15];return p*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+g*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=u*m*c-x*f*c+x*l*d-a*m*d-u*l*g+a*f*g,_=p*f*c-h*m*c-p*l*d+o*m*d+h*l*g-o*f*g,M=h*x*c-p*u*c+p*a*d-o*x*d-h*a*g+o*u*g,S=p*u*l-h*x*l-p*a*f+o*x*f+h*a*m-o*u*m,A=e*y+n*_+s*M+r*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/A;return t[0]=y*b,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*g-n*f*g)*b,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*g+n*l*g)*b,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*b,t[4]=_*b,t[5]=(h*m*r-p*f*r+p*s*d-e*m*d-h*s*g+e*f*g)*b,t[6]=(p*l*r-o*m*r-p*s*c+e*m*c+o*s*g-e*l*g)*b,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*b,t[8]=M*b,t[9]=(p*u*r-h*x*r-p*n*d+e*x*d+h*n*g-e*u*g)*b,t[10]=(o*x*r-p*a*r+p*n*c-e*x*c-o*n*g+e*a*g)*b,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*b,t[12]=S*b,t[13]=(h*x*s-p*u*s+p*n*f-e*x*f-h*n*m+e*u*m)*b,t[14]=(p*a*s-o*x*s-p*n*l+e*x*l+o*n*m-e*a*m)*b,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*b,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,m=o*u,g=a*u,y=l*c,_=l*h,M=l*u,S=n.x,A=n.y,b=n.z;return s[0]=(1-(x+g))*S,s[1]=(d+M)*S,s[2]=(p-_)*S,s[3]=0,s[4]=(d-M)*A,s[5]=(1-(f+g))*A,s[6]=(m+y)*A,s[7]=0,s[8]=(p+_)*b,s[9]=(m-y)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Rr.set(s[0],s[1],s[2]).length(),o=Rr.set(s[4],s[5],s[6]).length(),a=Rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ui.copy(this);let c=1/r,h=1/o,u=1/a;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=pi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===pi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===$o)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=pi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===pi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===$o)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Rr=new U,ui=new Ie,Vm=new U(0,0,0),Gm=new U(1,1,1),gs=new U,ol=new U,Fn=new U,Zf=new Ie,Jf=new es,Qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jf.setFromEuler(this),this.setFromQuaternion(Jf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hm=0,$f=new U,Cr=new es,Zi=new Ie,al=new U,Fo=new U,Wm=new U,Xm=new es,Kf=new U(1,0,0),jf=new U(0,1,0),Qf=new U(0,0,1),td={type:"added"},qm={type:"removed"},Ir={type:"childadded",child:null},Vh={type:"childremoved",child:null},Ye=class i extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Qn,n=new es,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new ge}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.premultiply(Cr),this}rotateX(t){return this.rotateOnAxis(Kf,t)}rotateY(t){return this.rotateOnAxis(jf,t)}rotateZ(t){return this.rotateOnAxis(Qf,t)}translateOnAxis(t,e){return $f.copy(t).applyQuaternion(this.quaternion),this.position.add($f.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kf,t)}translateY(t){return this.translateOnAxis(jf,t)}translateZ(t){return this.translateOnAxis(Qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?al.copy(t):al.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Fo,al,this.up):Zi.lookAt(al,Fo,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),Cr.setFromRotationMatrix(Zi),this.quaternion.premultiply(Cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(td),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qm),Vh.child=t,this.dispatchEvent(Vh),Vh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(td),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,t,Wm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,Xm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ye.DEFAULT_UP=new U(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new U,Ji=new U,Gh=new U,$i=new U,Pr=new U,Lr=new U,ed=new U,Hh=new U,Wh=new U,Xh=new U,qh=new Ke,Yh=new Ke,Zh=new Ke,Ki=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fi.subVectors(t,e),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fi.subVectors(s,e),Ji.subVectors(n,e),Gh.subVectors(t,e);let o=fi.dot(fi),a=fi.dot(Ji),l=fi.dot(Gh),c=Ji.dot(Ji),h=Ji.dot(Gh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return qh.setScalar(0),Yh.setScalar(0),Zh.setScalar(0),qh.fromBufferAttribute(t,e),Yh.fromBufferAttribute(t,n),Zh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(qh,r.x),o.addScaledVector(Yh,r.y),o.addScaledVector(Zh,r.z),o}static isFrontFacing(t,e,n,s){return fi.subVectors(n,e),Ji.subVectors(t,e),fi.cross(Ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),fi.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Pr.subVectors(s,n),Lr.subVectors(r,n),Hh.subVectors(t,n);let l=Pr.dot(Hh),c=Lr.dot(Hh);if(l<=0&&c<=0)return e.copy(n);Wh.subVectors(t,s);let h=Pr.dot(Wh),u=Lr.dot(Wh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Pr,o);Xh.subVectors(t,r);let d=Pr.dot(Xh),p=Lr.dot(Xh);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Lr,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return ed.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(ed,a);let g=1/(m+x+f);return o=x*g,a=f*g,e.copy(n).addScaledVector(Pr,o).addScaledVector(Lr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},l0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},ll={h:0,s:0,l:0};function Jh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=n,Re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Re.workingColorSpace){if(t=Pu(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Jh(o,r,t+1/3),this.g=Jh(o,r,t),this.b=Jh(o,r,t-1/3)}return Re.colorSpaceToWorking(this,s),this}setStyle(t,e=wn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){let n=l0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=Vr(t.r),this.g=Vr(t.g),this.b=Vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return Re.workingToColorSpace(xn.copy(this),t),Math.round(ve(xn.r*255,0,255))*65536+Math.round(ve(xn.g*255,0,255))*256+Math.round(ve(xn.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Re.workingColorSpace){return Re.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=wn){Re.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xs),this.setHSL(xs.h+t,xs.s+e,xs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xs),t.getHSL(ll);let n=Xo(xs.h,ll.h,e),s=Xo(xs.s,ll.s,e),r=Xo(xs.l,ll.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Qt;Qt.NAMES=l0;var Ym=0,xi=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=Hs,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cl,this.blendDst=Il,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(n.blending=this.blending),this.side!==Qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cl&&(n.blendSrc=this.blendSrc),this.blendDst!==Il&&(n.blendDst=this.blendDst),this.blendEquation!==vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==au&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Vt=class extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var sn=new U,cl=new _t,Zm=0,nn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dl,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cl.fromBufferAttribute(this,e),cl.applyMatrix3(t),this.setXY(e,cl.x,cl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=di(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=di(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=di(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dl&&(t.usage=this.usage),t}};var ea=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var na=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Jm=0,Kn=new Ie,$h=new Ye,Dr=new U,Bn=new Ui,Bo=new Ui,cn=new U,we=class i extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lu(t)?na:ea)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return $h.lookAt(t),$h.updateMatrix(),this.applyMatrix4($h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Bo.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(Bn.min,Bo.min),Bn.expandByPoint(cn),cn.addVectors(Bn.max,Bo.max),Bn.expandByPoint(cn)):(Bn.expandByPoint(Bo.min),Bn.expandByPoint(Bo.max))}Bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)cn.fromBufferAttribute(a,c),l&&(Dr.fromBufferAttribute(t,c),cn.add(Dr)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new U,l[w]=new U;let c=new U,h=new U,u=new U,f=new _t,d=new _t,p=new _t,x=new U,m=new U;function g(w,v,T){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,T),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,v),p.fromBufferAttribute(r,T),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(R),a[w].add(x),a[v].add(x),a[T].add(x),l[w].add(m),l[v].add(m),l[T].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let w=0,v=y.length;w<v;++w){let T=y[w],R=T.start,L=T.count;for(let D=R,N=R+L;D<N;D+=3)g(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new U,M=new U,S=new U,A=new U;function b(w){S.fromBufferAttribute(s,w),A.copy(S);let v=a[w];_.copy(v),_.sub(S.multiplyScalar(S.dot(v))).normalize(),M.crossVectors(A,v);let R=M.dot(l[w])<0?-1:1;o.setXYZW(w,_.x,_.y,_.z,R)}for(let w=0,v=y.length;w<v;++w){let T=y[w],R=T.start,L=T.count;for(let D=R,N=R+L;D<N;D+=3)b(t.getX(D+0)),b(t.getX(D+1)),b(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new nn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nd=new Ie,ks=new Qo,hl=new gi,id=new U,ul=new U,fl=new U,dl=new U,Kh=new U,pl=new U,sd=new U,ml=new U,Qe=class extends Ye{constructor(t=new we,e=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){pl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Kh.fromBufferAttribute(u,t),o?pl.addScaledVector(Kh,h):pl.addScaledVector(Kh.sub(e),h))}e.add(pl)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(r),ks.copy(t.ray).recast(t.near),!(hl.containsPoint(ks.origin)===!1&&(ks.intersectSphere(hl,id)===null||ks.origin.distanceToSquared(id)>(t.far-t.near)**2))&&(nd.copy(r).invert(),ks.copy(t.ray).applyMatrix4(nd),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,S=_;M<S;M+=3){let A=a.getX(M),b=a.getX(M+1),w=a.getX(M+2);s=gl(this,g,t,n,c,h,u,A,b,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),_=a.getX(m+1),M=a.getX(m+2);s=gl(this,o,t,n,c,h,u,y,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,S=_;M<S;M+=3){let A=M,b=M+1,w=M+2;s=gl(this,g,t,n,c,h,u,A,b,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,_=m+1,M=m+2;s=gl(this,o,t,n,c,h,u,y,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function $m(i,t,e,n,s,r,o,a){let l;if(t.side===on?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Qi,a),l===null)return null;ml.copy(a),ml.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ml);return c<e.near||c>e.far?null:{distance:c,point:ml.clone(),object:i}}function gl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ul),i.getVertexPosition(l,fl),i.getVertexPosition(c,dl);let h=$m(i,t,e,n,ul,fl,dl,sd);if(h){let u=new U;Ki.getBarycoord(sd,ul,fl,dl,u),s&&(h.uv=Ki.getInterpolatedAttribute(s,a,l,c,u,new _t)),r&&(h.uv1=Ki.getInterpolatedAttribute(r,a,l,c,u,new _t)),o&&(h.normal=Ki.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};Ki.getNormal(ul,fl,dl,f.normal),h.face=f,h.barycoord=u}return h}var yn=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function p(x,m,g,y,_,M,S,A,b,w,v){let T=M/b,R=S/w,L=M/2,D=S/2,N=A/2,V=b+1,O=w+1,F=0,k=0,Y=new U;for(let it=0;it<O;it++){let ot=it*R-D;for(let ut=0;ut<V;ut++){let At=ut*T-L;Y[x]=At*y,Y[m]=ot*_,Y[g]=N,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[g]=A>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(ut/b),u.push(1-it/w),F+=1}}for(let it=0;it<w;it++)for(let ot=0;ot<b;ot++){let ut=f+ot+V*it,At=f+ot+V*(it+1),Ot=f+(ot+1)+V*(it+1),Zt=f+(ot+1)+V*it;l.push(ut,At,Zt),l.push(At,Ot,Zt),k+=6}a.addGroup(d,k,v),d+=k,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function er(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=er(i[e]);for(let s in n)t[s]=n[s]}return t}function Km(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Du(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}var c0={clone:er,merge:vn},jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jm,this.fragmentShader=Qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=Km(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ia=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_s=new U,rd=new _t,od=new _t,hn=class extends ia{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(Wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_s.x,_s.y).multiplyScalar(-t/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-t/_s.z)}getViewSize(t,e){return this.getViewBounds(t,rd,od),e.subVectors(od,rd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ur=-90,Nr=1,qr=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Ur,Nr,t,e);s.layers=this.layers,this.add(s);let r=new hn(Ur,Nr,t,e);r.layers=this.layers,this.add(r);let o=new hn(Ur,Nr,t,e);o.layers=this.layers,this.add(o);let a=new hn(Ur,Nr,t,e);a.layers=this.layers,this.add(a);let l=new hn(Ur,Nr,t,e);l.layers=this.layers,this.add(l);let c=new hn(Ur,Nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$o)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sa=class extends An{constructor(t=[],e=Qs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yr=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yn(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:ss});r.uniforms.tEquirect.value=e;let o=new Qe(s,r),a=e.minFilter;return e.minFilter===Ss&&(e.minFilter=mi),new qr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ce=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},t1={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(t1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ys=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ra=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},oa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dl,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tn=new U,Jr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=di(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=di(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=di(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=di(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ni=class extends xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fr,Oo=new U,Br=new U,Or=new U,zr=new _t,zo=new _t,h0=new Ie,xl=new U,ko=new U,_l=new U,ad=new _t,jh=new _t,ld=new _t,ns=class extends Ye{constructor(t=new Ni){if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new we;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new oa(e,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new Jr(n,3,0,!1)),Fr.setAttribute("uv",new Jr(n,2,3,!1))}this.geometry=Fr,this.material=t,this.center=new _t(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Br.setFromMatrixScale(this.matrixWorld),h0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Or.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Br.multiplyScalar(-Or.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;yl(xl.set(-.5,-.5,0),Or,o,Br,s,r),yl(ko.set(.5,-.5,0),Or,o,Br,s,r),yl(_l.set(.5,.5,0),Or,o,Br,s,r),ad.set(0,0),jh.set(1,0),ld.set(1,1);let a=t.ray.intersectTriangle(xl,ko,_l,!1,Oo);if(a===null&&(yl(ko.set(-.5,.5,0),Or,o,Br,s,r),jh.set(0,1),a=t.ray.intersectTriangle(xl,_l,ko,!1,Oo),a===null))return;let l=t.ray.origin.distanceTo(Oo);l<t.near||l>t.far||e.push({distance:l,point:Oo.clone(),uv:Ki.getInterpolation(Oo,xl,ko,_l,ad,jh,ld,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function yl(i,t,e,n,s,r){zr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(zo.x=r*zr.x-s*zr.y,zo.y=s*zr.x+r*zr.y):zo.copy(zr),i.copy(t),i.x+=zo.x,i.y+=zo.y,i.applyMatrix4(h0)}var Bl=class extends An{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Pn,h=Pn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $r=class extends nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},kr=new Ie,cd=new Ie,vl=[],hd=new Ui,e1=new Ie,Vo=new Qe,Go=new gi,_i=class extends Qe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,e1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),hd.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Go.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Go)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Vo.geometry=this.geometry,Vo.material=this.material,Vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Go.copy(this.boundingSphere),Go.applyMatrix4(n),t.ray.intersectsSphere(Go)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),cd.multiplyMatrices(n,kr),Vo.matrixWorld=cd,Vo.raycast(t,vl);for(let o=0,a=vl.length;o<a;o++){let l=vl[o];l.instanceId=r,l.object=this,e.push(l)}vl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bl(new Float32Array(s*this.count),s,this.count,mc,Ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qh=new U,n1=new U,i1=new ge,Li=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Qh.subVectors(n,e).cross(n1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Qh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||i1.getNormalMatrix(t),s=this.coplanarPoint(Qh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vs=new gi,s1=new _t(.5,.5),Ml=new U,Kr=class{constructor(t=new Li,e=new Li,n=new Li,s=new Li,r=new Li,o=new Li){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],_=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-o,d-h,g-p,S-y).normalize(),s[1].setComponents(c+o,d+h,g+p,S+y).normalize(),s[2].setComponents(c+a,d+u,g+x,S+_).normalize(),s[3].setComponents(c-a,d-u,g-x,S-_).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,g-m,S-M).normalize();else if(s[4].setComponents(c-l,d-f,g-m,S-M).normalize(),e===pi)s[5].setComponents(c+l,d+f,g+m,S+M).normalize();else if(e===$o)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);let e=s1.distanceTo(t.center);return Vs.radius=.7071067811865476+e,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ml.x=s.normal.x>0?t.max.x:t.min.x,Ml.y=s.normal.y>0?t.max.y:t.min.y,Ml.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var jr=class extends xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ud=new Ie,lu=new Qo,bl=new gi,Sl=new U,aa=class extends Ye{constructor(t=new we,e=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(s),bl.radius+=r,t.ray.intersectsSphere(bl)===!1)return;ud.copy(s).invert(),lu.copy(t.ray).applyMatrix4(ud);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let m=c.getX(p);Sl.fromBufferAttribute(u,m),fd(Sl,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)Sl.fromBufferAttribute(u,p),fd(Sl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fd(i,t,e,n,s,r,o){let a=lu.distanceSqToPoint(i);if(a<e){let l=new U;lu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var la=class extends An{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ca=class extends An{constructor(t,e,n=Ts,s,r,o,a=Pn,l=Pn,c,h=Hr,u=1){if(h!==Hr&&h!==oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ha=class extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Fi=class i extends we{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,h=new _t;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(a,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yi=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=n/2,g=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(d,2));function y(){let M=new U,S=new U,A=0,b=(e-t)/n;for(let w=0;w<=r;w++){let v=[],T=w/r,R=T*(e-t)+t;for(let L=0;L<=s;L++){let D=L/s,N=D*l+a,V=Math.sin(N),O=Math.cos(N);S.x=R*V,S.y=-T*n+m,S.z=R*O,u.push(S.x,S.y,S.z),M.set(V,b,O).normalize(),f.push(M.x,M.y,M.z),d.push(D,1-T),v.push(p++)}x.push(v)}for(let w=0;w<s;w++)for(let v=0;v<r;v++){let T=x[v][w],R=x[v+1][w],L=x[v+1][w+1],D=x[v][w+1];(t>0||v!==0)&&(h.push(T,R,D),A+=3),(e>0||v!==r-1)&&(h.push(R,L,D),A+=3)}c.addGroup(g,A,0),g+=A}function _(M){let S=p,A=new _t,b=new U,w=0,v=M===!0?t:e,T=M===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*T,0),f.push(0,T,0),d.push(.5,.5),p++;let R=p;for(let L=0;L<=s;L++){let N=L/s*l+a,V=Math.cos(N),O=Math.sin(N);b.x=v*O,b.y=m*T,b.z=v*V,u.push(b.x,b.y,b.z),f.push(0,T,0),A.x=V*.5+.5,A.y=O*.5*T+.5,d.push(A.x,A.y),p++}for(let L=0;L<s;L++){let D=S+L,N=R+L;M===!0?h.push(N,N+1,D):h.push(N+1,N,D),w+=3}c.addGroup(g,w,M===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new _t:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new Ie;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ve(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ve(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qr=class extends On{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ol=class extends Qr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Uu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Tl=new U,tu=new Uu,eu=new Uu,nu=new Uu,vi=class extends On{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Tl.subVectors(s[0],s[1]).add(s[0]),c=Tl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Tl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),tu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),eu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),nu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(tu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),eu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),nu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(tu.calc(l),eu.calc(l),nu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function dd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function r1(i,t){let e=1-i;return e*e*t}function o1(i,t){return 2*(1-i)*i*t}function a1(i,t){return i*i*t}function qo(i,t,e,n){return r1(i,t)+o1(i,e)+a1(i,n)}function l1(i,t){let e=1-i;return e*e*e*t}function c1(i,t){let e=1-i;return 3*e*e*i*t}function h1(i,t){return 3*(1-i)*i*i*t}function u1(i,t){return i*i*i*t}function Yo(i,t,e,n,s){return l1(i,t)+c1(i,e)+h1(i,n)+u1(i,s)}var ua=class extends On{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yo(t,s.x,r.x,o.x,a.x),Yo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zl=class extends On{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yo(t,s.x,r.x,o.x,a.x),Yo(t,s.y,r.y,o.y,a.y),Yo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fa=class extends On{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends On{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends On{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(qo(t,s.x,r.x,o.x),qo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends On{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(qo(t,s.x,r.x,o.x),qo(t,s.y,r.y,o.y),qo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(dd(a,l.x,c.x,h.x,u.x),dd(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},cu=Object.freeze({__proto__:null,ArcCurve:Ol,CatmullRomCurve3:vi,CubicBezierCurve:ua,CubicBezierCurve3:zl,EllipseCurve:Qr,LineCurve:fa,LineCurve3:kl,QuadraticBezierCurve:da,QuadraticBezierCurve3:pa,SplineCurve:ma}),Vl=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new cu[s.type]().fromJSON(s))}return this}},ga=class extends Vl{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fa(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new da(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ua(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ma(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Qr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},to=class extends ga{constructor(t){super(t),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ga().fromJSON(s))}return this}};function f1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=u0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=x1(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return xa(r,o,e,a,l,c,0),o}function u0(i,t,e,n,s){let r;if(s===R1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=pd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=pd(o/n|0,i[o],i[o+1],r);return r&&eo(r,r.next)&&(ya(r),r=r.next),r}function Zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(eo(e,e.next)||$e(e.prev,e,e.next)===0)){if(ya(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&b1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?p1(i,n,s,r):d1(i)){t.push(l.i,i.i,c.i),ya(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=m1(Zs(i),t),xa(i,t,e,n,s,r,2)):o===2&&g1(i,t,e,n,s,r):xa(Zs(i),t,e,n,s,r,1);break}}}function d1(i){let t=i.prev,e=i,n=i.next;if($e(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ho(s,a,r,l,o,c,p.x,p.y)&&$e(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function p1(i,t,e,n){let s=i.prev,r=i,o=i.next;if($e(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),g=hu(d,p,t,e,n),y=hu(x,m,t,e,n),_=i.prevZ,M=i.nextZ;for(;_&&_.z>=g&&M&&M.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&Ho(a,h,l,u,c,f,_.x,_.y)&&$e(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Ho(a,h,l,u,c,f,M.x,M.y)&&$e(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&Ho(a,h,l,u,c,f,_.x,_.y)&&$e(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Ho(a,h,l,u,c,f,M.x,M.y)&&$e(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function m1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!eo(n,s)&&d0(n,e,e.next,s)&&_a(n,s)&&_a(s,n)&&(t.push(n.i,e.i,s.i),ya(e),ya(e.next),e=i=s),e=e.next}while(e!==i);return Zs(e)}function g1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&w1(o,a)){let l=p0(o,a);o=Zs(o,o.next),l=Zs(l,l.next),xa(o,t,e,n,s,r,0),xa(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function x1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=u0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(T1(c))}s.sort(_1);for(let r=0;r<s.length;r++)e=y1(s[r],e);return e}function _1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function y1(i,t){let e=v1(i,t);if(!e)return t;let n=p0(e,i);return Zs(n,n.next),Zs(e,e.next)}function v1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(eo(i,e))return e;do{if(eo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&f0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);_a(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&M1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function M1(i,t){return $e(i.prev,i,t.prev)<0&&$e(t.next,i,i.next)<0}function b1(i,t,e,n){let s=i;do s.z===0&&(s.z=hu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,S1(s)}function S1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function hu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function T1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function f0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ho(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&f0(i,t,e,n,s,r,o,a)}function w1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!A1(i,t)&&(_a(i,t)&&_a(t,i)&&E1(i,t)&&($e(i.prev,i,t.prev)||$e(i,t.prev,t))||eo(i,t)&&$e(i.prev,i,i.next)>0&&$e(t.prev,t,t.next)>0)}function $e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function eo(i,t){return i.x===t.x&&i.y===t.y}function d0(i,t,e,n){let s=Al($e(i,t,e)),r=Al($e(i,t,n)),o=Al($e(e,n,i)),a=Al($e(e,n,t));return!!(s!==r&&o!==a||s===0&&wl(i,e,t)||r===0&&wl(i,n,t)||o===0&&wl(e,i,n)||a===0&&wl(e,t,n))}function wl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Al(i){return i>0?1:i<0?-1:0}function A1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&d0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function _a(i,t){return $e(i.prev,i,i.next)<0?$e(i,t,i.next)>=0&&$e(i,i.prev,t)>=0:$e(i,t,i.prev)<0||$e(i,i.next,t)<0}function E1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function p0(i,t){let e=uu(i.i,i.x,i.y),n=uu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function pd(i,t,e,n){let s=uu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ya(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function R1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var fu=class{static triangulate(t,e,n=2){return f1(t,e,n)}},Gr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];md(t),gd(n,t);let o=t.length;e.forEach(md);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,gd(n,e[l]);let a=fu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function md(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function gd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Mi=class i extends we{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ve(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new U,f=new _t,d=new U,p=new U,x=new U,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=e;y++){let _=n+y*h*s,M=Math.sin(_),S=Math.cos(_);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*M,u.y=t[A].y,u.z=t[A].x*S,o.push(u.x,u.y,u.z),f.x=y/e,f.y=A/(t.length-1),a.push(f.x,f.y);let b=l[3*A+0]*M,w=l[3*A+1],v=l[3*A+0]*S;c.push(b,w,v)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let M=_+y*t.length,S=M,A=M+t.length,b=M+t.length+1,w=M+1;r.push(S,A,w),r.push(b,w,A)}this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("uv",new he(a,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Me=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*f-o;for(let _=0;_<c;_++){let M=_*u-r;p.push(M,-y,0),x.push(0,0,1),m.push(_/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let _=y+c*g,M=y+c*(g+1),S=y+1+c*(g+1),A=y+1+c*g;d.push(_,M,A),d.push(M,S,A)}this.setIndex(d),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},va=class i extends we{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new U,p=new _t;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let y=g+m,_=y,M=y+n+1,S=y+n+2,A=y+1;a.push(_,M,A),a.push(M,S,A)}}this.setIndex(a),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ma=class i extends we{constructor(t=new to([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new he(s,3)),this.setAttribute("normal",new he(r,3)),this.setAttribute("uv",new he(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;Gr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];Gr.isClockWise(y)===!0&&(p[m]=y.reverse())}let x=Gr.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];d=d.concat(y)}for(let m=0,g=d.length;m<g;m++){let y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=x.length;m<g;m++){let y=x[m],_=y[0]+u,M=y[1]+u,S=y[2]+u;n.push(_,M,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return C1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function C1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var bi=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,f=new U,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],_=g/n,M=0;g===0&&o===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let S=0;S<=e;S++){let A=S/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(A+M,1-_),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let _=h[g][y+1],M=h[g][y],S=h[g+1][y],A=h[g+1][y+1];(g!==0||o>0)&&d.push(_,M,A),(g!==n-1||l<Math.PI)&&d.push(M,S,A)}this.setIndex(d),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var is=class i extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new U,u=new U,f=new U;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let x=p/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,g=(s+1)*(d-1)+p,y=(s+1)*d+p;o.push(x,m,y),o.push(m,g,y)}this.setIndex(o),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ba=class i extends we{constructor(t=new pa(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new _t,h=new U,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(d,2));function x(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),y(),g()}function m(_){h=t.getPointAt(_/e,h);let M=o.normals[_],S=o.binormals[_];for(let A=0;A<=s;A++){let b=A/s*Math.PI*2,w=Math.sin(b),v=-Math.cos(b);l.x=v*M.x+w*S.x,l.y=v*M.y+w*S.y,l.z=v*M.z+w*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let _=1;_<=e;_++)for(let M=1;M<=s;M++){let S=(s+1)*(_-1)+(M-1),A=(s+1)*_+(M-1),b=(s+1)*_+M,w=(s+1)*(_-1)+M;p.push(S,A,w),p.push(A,b,w)}}function y(){for(let _=0;_<=e;_++)for(let M=0;M<=s;M++)c.x=_/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new cu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Rn=class extends xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sa=class extends Rn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _t(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ti=class extends xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Gl=class extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hl=class extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function El(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function I1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Js=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wl=class extends Js{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:su,endingEnd:su}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ru:r=t,a=2*e-n;break;case ou:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ru:o=t,l=2*n-e;break;case ou:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,_=(-1-d)*m+(1.5+d)*x+.5*p,M=d*m-d*x;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+y*o[c+S]+_*o[l+S]+M*o[u+S];return r}},Xl=class extends Js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ql=class extends Js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=El(e,this.TimeBufferType),this.values=El(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:El(t.times,Array),values:El(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Zo:e=this.InterpolantFactoryMethodDiscrete;break;case Ll:e=this.InterpolantFactoryMethodLinear;break;case Rl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zo;case this.InterpolantFactoryMethodLinear:return Ll;case this.InterpolantFactoryMethodSmooth:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&I1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Ll;var Ms=class extends zn{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Zo;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="color";var Zl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Zl.prototype.ValueTypeName="number";var Jl=class extends Js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)es.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ta=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends zn{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Zo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};$l.prototype.ValueTypeName="vector";var Kl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},m0=new Kl,jl=class{constructor(t){this.manager=t!==void 0?t:m0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var no=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},$s=class extends no{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},iu=new Ie,xd=new U,_d=new U,Ql=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;xd.setFromMatrixPosition(t.matrixWorld),e.position.copy(xd),_d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_d),e.updateMatrixWorld(),iu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(iu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(iu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},du=class extends Ql{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=qs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},wa=class extends no{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new du}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Aa=class extends ia{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pu=class extends Ql{constructor(){super(new Aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ks=class extends no{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new pu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var tc=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Nu="\\[\\]\\.:\\/",P1=new RegExp("["+Nu+"]","g"),Fu="[^"+Nu+"]",L1="[^"+Nu.replace("\\.","")+"]",D1=/((?:WC+[\/:])*)/.source.replace("WC",Fu),U1=/(WCOD+)?/.source.replace("WCOD",L1),N1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),F1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),B1=new RegExp("^"+D1+U1+N1+F1+"$"),O1=["material","materials","bones","map"],mu=class{constructor(t,e,n){let s=n||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(P1,"")}static parseTrackName(t){let e=B1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);O1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=mu;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fy=new Float32Array(1);function Bu(i,t,e,n){let s=z1(n);switch(e){case wu:return i*t;case mc:return i*t/s.components*s.byteLength;case gc:return i*t/s.components*s.byteLength;case Eu:return i*t*2/s.components*s.byteLength;case xc:return i*t*2/s.components*s.byteLength;case Au:return i*t*3/s.components*s.byteLength;case ei:return i*t*4/s.components*s.byteLength;case _c:return i*t*4/s.components*s.byteLength;case Ca:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pa:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:case bc:return Math.max(i,16)*Math.max(t,8)/4;case yc:case Mc:return Math.max(i,8)*Math.max(t,8)/2;case Sc:case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case kc:case Vc:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hc:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xc:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function z1(i){switch(i){case Si:case Mu:return{byteLength:1,components:1};case io:case bu:case so:return{byteLength:2,components:1};case dc:case pc:return{byteLength:2,components:4};case Ts:case fc:case Ti:return{byteLength:4,components:1};case Su:case Tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function z0(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function W1(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var X1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q1=`#ifdef USE_ALPHAHASH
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
#endif`,Y1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K1=`#ifdef USE_AOMAP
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
#endif`,j1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q1=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,t2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s2=`#ifdef USE_IRIDESCENCE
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
#endif`,r2=`#ifdef USE_BUMPMAP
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
#endif`,o2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,u2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,f2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,d2=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,p2=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,m2=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,g2=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,x2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M2="gl_FragColor = linearToOutputTexel( gl_FragColor );",b2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,T2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w2=`#ifdef USE_ENVMAP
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
#endif`,A2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,R2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L2=`#ifdef USE_GRADIENTMAP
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
}`,D2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F2=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,B2=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,O2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,H2=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,W2=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,X2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,q2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tg=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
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
#endif`,ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Cg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Og=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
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
}`,Kg=`#if DEPTH_PACKING == 3200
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
}`,jg=`#define DISTANCE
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
}`,Qg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,t3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n3=`uniform float scale;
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
}`,i3=`uniform vec3 diffuse;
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
}`,s3=`#include <common>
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
}`,r3=`uniform vec3 diffuse;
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
}`,o3=`#define LAMBERT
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
}`,a3=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,l3=`#define MATCAP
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
}`,c3=`#define MATCAP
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
}`,h3=`#define NORMAL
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
}`,u3=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,f3=`#define PHONG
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
}`,d3=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,p3=`#define STANDARD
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
}`,m3=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,g3=`#define TOON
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
}`,x3=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_3=`uniform float size;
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
}`,y3=`uniform vec3 diffuse;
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
}`,v3=`#include <common>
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
}`,M3=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,b3=`uniform float rotation;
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
}`,S3=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:X1,alphahash_pars_fragment:q1,alphamap_fragment:Y1,alphamap_pars_fragment:Z1,alphatest_fragment:J1,alphatest_pars_fragment:$1,aomap_fragment:K1,aomap_pars_fragment:j1,batching_pars_vertex:Q1,batching_vertex:t2,begin_vertex:e2,beginnormal_vertex:n2,bsdfs:i2,iridescence_fragment:s2,bumpmap_pars_fragment:r2,clipping_planes_fragment:o2,clipping_planes_pars_fragment:a2,clipping_planes_pars_vertex:l2,clipping_planes_vertex:c2,color_fragment:h2,color_pars_fragment:u2,color_pars_vertex:f2,color_vertex:d2,common:p2,cube_uv_reflection_fragment:m2,defaultnormal_vertex:g2,displacementmap_pars_vertex:x2,displacementmap_vertex:_2,emissivemap_fragment:y2,emissivemap_pars_fragment:v2,colorspace_fragment:M2,colorspace_pars_fragment:b2,envmap_fragment:S2,envmap_common_pars_fragment:T2,envmap_pars_fragment:w2,envmap_pars_vertex:A2,envmap_physical_pars_fragment:B2,envmap_vertex:E2,fog_vertex:R2,fog_pars_vertex:C2,fog_fragment:I2,fog_pars_fragment:P2,gradientmap_pars_fragment:L2,lightmap_pars_fragment:D2,lights_lambert_fragment:U2,lights_lambert_pars_fragment:N2,lights_pars_begin:F2,lights_toon_fragment:O2,lights_toon_pars_fragment:z2,lights_phong_fragment:k2,lights_phong_pars_fragment:V2,lights_physical_fragment:G2,lights_physical_pars_fragment:H2,lights_fragment_begin:W2,lights_fragment_maps:X2,lights_fragment_end:q2,logdepthbuf_fragment:Y2,logdepthbuf_pars_fragment:Z2,logdepthbuf_pars_vertex:J2,logdepthbuf_vertex:$2,map_fragment:K2,map_pars_fragment:j2,map_particle_fragment:Q2,map_particle_pars_fragment:tg,metalnessmap_fragment:eg,metalnessmap_pars_fragment:ng,morphinstance_vertex:ig,morphcolor_vertex:sg,morphnormal_vertex:rg,morphtarget_pars_vertex:og,morphtarget_vertex:ag,normal_fragment_begin:lg,normal_fragment_maps:cg,normal_pars_fragment:hg,normal_pars_vertex:ug,normal_vertex:fg,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:mg,clearcoat_pars_fragment:gg,iridescence_pars_fragment:xg,opaque_fragment:_g,packing:yg,premultiplied_alpha_fragment:vg,project_vertex:Mg,dithering_fragment:bg,dithering_pars_fragment:Sg,roughnessmap_fragment:Tg,roughnessmap_pars_fragment:wg,shadowmap_pars_fragment:Ag,shadowmap_pars_vertex:Eg,shadowmap_vertex:Rg,shadowmask_pars_fragment:Cg,skinbase_vertex:Ig,skinning_pars_vertex:Pg,skinning_vertex:Lg,skinnormal_vertex:Dg,specularmap_fragment:Ug,specularmap_pars_fragment:Ng,tonemapping_fragment:Fg,tonemapping_pars_fragment:Bg,transmission_fragment:Og,transmission_pars_fragment:zg,uv_pars_fragment:kg,uv_pars_vertex:Vg,uv_vertex:Gg,worldpos_vertex:Hg,background_vert:Wg,background_frag:Xg,backgroundCube_vert:qg,backgroundCube_frag:Yg,cube_vert:Zg,cube_frag:Jg,depth_vert:$g,depth_frag:Kg,distanceRGBA_vert:jg,distanceRGBA_frag:Qg,equirect_vert:t3,equirect_frag:e3,linedashed_vert:n3,linedashed_frag:i3,meshbasic_vert:s3,meshbasic_frag:r3,meshlambert_vert:o3,meshlambert_frag:a3,meshmatcap_vert:l3,meshmatcap_frag:c3,meshnormal_vert:h3,meshnormal_frag:u3,meshphong_vert:f3,meshphong_frag:d3,meshphysical_vert:p3,meshphysical_frag:m3,meshtoon_vert:g3,meshtoon_frag:x3,points_vert:_3,points_frag:y3,shadow_vert:v3,shadow_frag:M3,sprite_vert:b3,sprite_frag:S3},Tt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Oi={basic:{uniforms:vn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:vn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:vn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:vn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:vn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:vn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:vn([Tt.points,Tt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:vn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:vn([Tt.common,Tt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:vn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:vn([Tt.sprite,Tt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distanceRGBA:{uniforms:vn([Tt.common,Tt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distanceRGBA_vert,fragmentShader:be.distanceRGBA_frag},shadow:{uniforms:vn([Tt.lights,Tt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Oi.physical={uniforms:vn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var Zc={r:0,b:0,g:0},nr=new Qn,T3=new Ie;function w3(i,t,e,n,s,r,o){let a=new Qt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?e:t).get(M)),M}function x(_){let M=!1,S=p(_);S===null?g(a,l):S&&S.isColor&&(g(S,1),M=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,M){let S=p(M);S&&(S.isCubeTexture||S.mapping===Ea)?(h===void 0&&(h=new Qe(new yn(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:er(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),nr.copy(M.backgroundRotation),nr.x*=-1,nr.y*=-1,nr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(T3.makeRotationFromEuler(nr)),h.material.toneMapped=Re.getTransfer(S.colorSpace)!==Fe,(u!==S||f!==S.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Qe(new Me(2,2),new En({name:"BackgroundMaterial",uniforms:er(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Re.getTransfer(S.colorSpace)!==Fe,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function g(_,M){_.getRGB(Zc,Du(i)),n.buffers.color.setClear(Zc.r,Zc.g,Zc.b,M,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),l=M,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,g(a,l)},render:x,addToRenderList:m,dispose:y}}function A3(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(T,R,L,D,N){let V=!1,O=u(D,L,R);r!==O&&(r=O,c(r.object)),V=d(T,D,L,N),V&&p(T,D,L,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(T,R,L,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,R,L){let D=L.wireframe===!0,N=n[T.id];N===void 0&&(N={},n[T.id]=N);let V=N[R.id];V===void 0&&(V={},N[R.id]=V);let O=V[D];return O===void 0&&(O=f(l()),V[D]=O),O}function f(T){let R=[],L=[],D=[];for(let N=0;N<e;N++)R[N]=0,L[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:D,object:T,attributes:{},index:null}}function d(T,R,L,D){let N=r.attributes,V=R.attributes,O=0,F=L.getAttributes();for(let k in F)if(F[k].location>=0){let it=N[k],ot=V[k];if(ot===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(ot=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(ot=T.instanceColor)),it===void 0||it.attribute!==ot||ot&&it.data!==ot.data)return!0;O++}return r.attributesNum!==O||r.index!==D}function p(T,R,L,D){let N={},V=R.attributes,O=0,F=L.getAttributes();for(let k in F)if(F[k].location>=0){let it=V[k];it===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(it=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(it=T.instanceColor));let ot={};ot.attribute=it,it&&it.data&&(ot.data=it.data),N[k]=ot,O++}r.attributes=N,r.attributesNum=O,r.index=D}function x(){let T=r.newAttributes;for(let R=0,L=T.length;R<L;R++)T[R]=0}function m(T){g(T,0)}function g(T,R){let L=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;L[T]=1,D[T]===0&&(i.enableVertexAttribArray(T),D[T]=1),N[T]!==R&&(i.vertexAttribDivisor(T,R),N[T]=R)}function y(){let T=r.newAttributes,R=r.enabledAttributes;for(let L=0,D=R.length;L<D;L++)R[L]!==T[L]&&(i.disableVertexAttribArray(L),R[L]=0)}function _(T,R,L,D,N,V,O){O===!0?i.vertexAttribIPointer(T,R,L,N,V):i.vertexAttribPointer(T,R,L,D,N,V)}function M(T,R,L,D){x();let N=D.attributes,V=L.getAttributes(),O=R.defaultAttributeValues;for(let F in V){let k=V[F];if(k.location>=0){let Y=N[F];if(Y===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor)),Y!==void 0){let it=Y.normalized,ot=Y.itemSize,ut=t.get(Y);if(ut===void 0)continue;let At=ut.buffer,Ot=ut.type,Zt=ut.bytesPerElement,nt=Ot===i.INT||Ot===i.UNSIGNED_INT||Y.gpuType===fc;if(Y.isInterleavedBufferAttribute){let rt=Y.data,Et=rt.stride,jt=Y.offset;if(rt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<k.locationSize;Rt++)g(k.location+Rt,rt.meshPerAttribute);T.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Rt=0;Rt<k.locationSize;Rt++)m(k.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,At);for(let Rt=0;Rt<k.locationSize;Rt++)_(k.location+Rt,ot/k.locationSize,Ot,it,Et*Zt,(jt+ot/k.locationSize*Rt)*Zt,nt)}else{if(Y.isInstancedBufferAttribute){for(let rt=0;rt<k.locationSize;rt++)g(k.location+rt,Y.meshPerAttribute);T.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let rt=0;rt<k.locationSize;rt++)m(k.location+rt);i.bindBuffer(i.ARRAY_BUFFER,At);for(let rt=0;rt<k.locationSize;rt++)_(k.location+rt,ot/k.locationSize,Ot,it,ot*Zt,ot/k.locationSize*rt*Zt,nt)}}else if(O!==void 0){let it=O[F];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(k.location,it);break;case 3:i.vertexAttrib3fv(k.location,it);break;case 4:i.vertexAttrib4fv(k.location,it);break;default:i.vertexAttrib1fv(k.location,it)}}}}y()}function S(){w();for(let T in n){let R=n[T];for(let L in R){let D=R[L];for(let N in D)h(D[N].object),delete D[N];delete R[L]}delete n[T]}}function A(T){if(n[T.id]===void 0)return;let R=n[T.id];for(let L in R){let D=R[L];for(let N in D)h(D[N].object),delete D[N];delete R[L]}delete n[T.id]}function b(T){for(let R in n){let L=n[R];if(L[T.id]===void 0)continue;let D=L[T.id];for(let N in D)h(D[N].object),delete D[N];delete L[T.id]}}function w(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:v,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function E3(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function R3(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==ei&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let w=b===so&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Si&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Ti&&!w)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:S,maxSamples:A}}function C3(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Li,a=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,_=y*4,M=g.clippingState||null;l.value=M,M=h(p,f,_,d);for(let S=0;S!==_;++S)M[S]=e[S];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,M=d;_!==x;++_,M+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function I3(i){let t=new WeakMap;function e(o,a){return a===cc?o.mapping=Qs:a===hc&&(o.mapping=tr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===cc||a===hc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Yr(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var lo=4,g0=[.125,.215,.35,.446,.526,.582],rr=20,Ou=new Aa,x0=new Qt,zu=null,ku=0,Vu=0,Gu=!1,sr=(1+Math.sqrt(5))/2,ao=1/sr,_0=[new U(-sr,ao,0),new U(sr,ao,0),new U(-ao,0,sr),new U(ao,0,sr),new U(0,sr,-ao),new U(0,sr,ao),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],P3=new U,ho=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=P3}=r;zu=this._renderer.getRenderTarget(),ku=this._renderer.getActiveCubeFace(),Vu=this._renderer.getActiveMipmapLevel(),Gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=M0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=v0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zu,ku,Vu),this._renderer.xr.enabled=Gu,t.scissorTest=!1,Jc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qs||t.mapping===tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zu=this._renderer.getRenderTarget(),ku=this._renderer.getActiveCubeFace(),Vu=this._renderer.getActiveMipmapLevel(),Gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mi,minFilter:mi,generateMipmaps:!1,type:so,format:ei,colorSpace:Xs,depthBuffer:!1},s=y0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=y0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=L3(r)),this._blurMaterial=D3(r,t,e)}return s}_compileMaterial(t){let e=new Qe(this._lodPlanes[0],t);this._renderer.compile(e,Ou)}_sceneToCubeUV(t,e,n,s,r){let l=new hn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(x0),u.toneMapping=rs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Vt({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),m=new Qe(new yn,x),g=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,g=!0):(x.color.copy(x0),g=!0);for(let _=0;_<6;_++){let M=_%3;M===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):M===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let S=this._cubeSize;Jc(s,M*S,_>2?S:0,S,S),u.setRenderTarget(s),g&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Qs||t.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=M0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=v0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Jc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ou)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_0[(s-r-1)%_0.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Qe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*rr-1),x=r/p,m=isFinite(r)?1+Math.floor(h*x):rr;m>rr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rr}`);let g=[],y=0;for(let b=0;b<rr;++b){let w=b/x,v=Math.exp(-w*w/2);g.push(v),b===0?y+=v:b<m&&(y+=2*v)}for(let b=0;b<g.length;b++)g[b]=g[b]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-n;let M=this._sizeLods[s],S=3*M*(s>_-lo?s-_+lo:0),A=4*(this._cubeSize-M);Jc(e,S,A,3*M,2*M),l.setRenderTarget(e),l.render(u,Ou)}};function L3(i){let t=[],e=[],n=[],s=i,r=i-lo+1+g0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-lo?l=g0[o-i+lo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,m=2,g=1,y=new Float32Array(x*p*d),_=new Float32Array(m*p*d),M=new Float32Array(g*p*d);for(let A=0;A<d;A++){let b=A%3*2/3-1,w=A>2?0:-1,v=[b,w,0,b+2/3,w,0,b+2/3,w+1,0,b,w,0,b+2/3,w+1,0,b,w+1,0];y.set(v,x*p*A),_.set(f,m*p*A);let T=[A,A,A,A,A,A];M.set(T,g*p*A)}let S=new we;S.setAttribute("position",new nn(y,x)),S.setAttribute("uv",new nn(_,m)),S.setAttribute("faceIndex",new nn(M,g)),t.push(S),s>lo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function y0(i,t,e){let n=new jn(i,t,e);return n.texture.mapping=Ea,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function D3(i,t,e){let n=new Float32Array(rr),s=new U(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ju(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function v0(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ju(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function M0(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ju(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function ju(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function U3(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===cc||l===hc,h=l===Qs||l===tr;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ho(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ho(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function N3(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function F3(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,M=y.length;_<M;_+=3){let S=y[_+0],A=y[_+1],b=y[_+2];f.push(S,A,A,b,b,S)}}else if(p!==void 0){let y=p.array;x=p.version;for(let _=0,M=y.length/3-1;_<M;_+=3){let S=_+0,A=_+1,b=_+2;f.push(S,A,A,b,b,S)}}else return;let m=new(Lu(f)?na:ea)(f,1);m.version=x;let g=r.get(u);g&&t.remove(g),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function B3(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,n,1)}function u(f,d,p,x){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)c(f[g]/o,d[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,p);let g=0;for(let y=0;y<p;y++)g+=d[y]*x[y];e.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function O3(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function z3(i,t,e){let n=new WeakMap,s=new Ke;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let v=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let M=a.attributes.position.count*_,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*S*4*u),b=new jo(A,M,S,u);b.type=Ti,b.needsUpdate=!0;let w=_*4;for(let T=0;T<u;T++){let R=m[T],L=g[T],D=y[T],N=M*S*4*T;for(let V=0;V<R.count;V++){let O=V*w;d===!0&&(s.fromBufferAttribute(R,V),A[N+O+0]=s.x,A[N+O+1]=s.y,A[N+O+2]=s.z,A[N+O+3]=0),p===!0&&(s.fromBufferAttribute(L,V),A[N+O+4]=s.x,A[N+O+5]=s.y,A[N+O+6]=s.z,A[N+O+7]=0),x===!0&&(s.fromBufferAttribute(D,V),A[N+O+8]=s.x,A[N+O+9]=s.y,A[N+O+10]=s.z,A[N+O+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:b,size:new _t(M,S)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function k3(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var k0=new An,b0=new ca(1,1),V0=new jo,G0=new Fl,H0=new sa,S0=[],T0=[],w0=new Float32Array(16),A0=new Float32Array(9),E0=new Float32Array(4);function uo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=S0[s];if(r===void 0&&(r=new Float32Array(s),S0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jc(i,t){let e=T0[t];e===void 0&&(e=new Int32Array(t),T0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function V3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function G3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function H3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function W3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function X3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;E0.set(n),i.uniformMatrix2fv(this.addr,!1,E0),ln(e,n)}}function q3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;A0.set(n),i.uniformMatrix3fv(this.addr,!1,A0),ln(e,n)}}function Y3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;w0.set(n),i.uniformMatrix4fv(this.addr,!1,w0),ln(e,n)}}function Z3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function J3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function $3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function K3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function j3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Q3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(b0.compareFunction=Ru,r=b0):r=k0,e.setTexture2D(t||r,s)}function ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||G0,s)}function sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||H0,s)}function rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||V0,s)}function ox(i){switch(i){case 5126:return V3;case 35664:return G3;case 35665:return H3;case 35666:return W3;case 35674:return X3;case 35675:return q3;case 35676:return Y3;case 5124:case 35670:return Z3;case 35667:case 35671:return J3;case 35668:case 35672:return $3;case 35669:case 35673:return K3;case 5125:return j3;case 36294:return Q3;case 36295:return tx;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}function ax(i,t){i.uniform1fv(this.addr,t)}function lx(i,t){let e=uo(t,this.size,2);i.uniform2fv(this.addr,e)}function cx(i,t){let e=uo(t,this.size,3);i.uniform3fv(this.addr,e)}function hx(i,t){let e=uo(t,this.size,4);i.uniform4fv(this.addr,e)}function ux(i,t){let e=uo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function fx(i,t){let e=uo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dx(i,t){let e=uo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function px(i,t){i.uniform1iv(this.addr,t)}function mx(i,t){i.uniform2iv(this.addr,t)}function gx(i,t){i.uniform3iv(this.addr,t)}function xx(i,t){i.uniform4iv(this.addr,t)}function _x(i,t){i.uniform1uiv(this.addr,t)}function yx(i,t){i.uniform2uiv(this.addr,t)}function vx(i,t){i.uniform3uiv(this.addr,t)}function Mx(i,t){i.uniform4uiv(this.addr,t)}function bx(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||k0,r[o])}function Sx(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||G0,r[o])}function Tx(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||H0,r[o])}function wx(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||V0,r[o])}function Ax(i){switch(i){case 5126:return ax;case 35664:return lx;case 35665:return cx;case 35666:return hx;case 35674:return ux;case 35675:return fx;case 35676:return dx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return xx;case 5125:return _x;case 36294:return yx;case 36295:return vx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return wx}}var Wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ox(e.type)}},Xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ax(e.type)}},qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Hu=/(\w+)(\])?(\[|\.)?/g;function R0(i,t){i.seq.push(t),i.map[t.id]=t}function Ex(i,t,e){let n=i.name,s=n.length;for(Hu.lastIndex=0;;){let r=Hu.exec(n),o=Hu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){R0(e,c===void 0?new Wu(a,i,t):new Xu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new qu(a),R0(e,u)),e=u}}}var co=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ex(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function C0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Rx=37297,Cx=0;function Ix(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var I0=new ge;function Px(i){Re._getMatrix(I0,Re.workingColorSpace,i);let t=`mat3( ${I0.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(i)){case Jo:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function P0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ix(i.getShaderSource(t),a)}else return r}function Lx(i,t){let e=Px(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Dx(i,t){let e;switch(t){case Gd:e="Linear";break;case Hd:e="Reinhard";break;case Wd:e="Cineon";break;case Xd:e="ACESFilmic";break;case Yd:e="AgX";break;case Zd:e="Neutral";break;case qd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $c=new U;function Ux(){Re.getLuminanceCoefficients($c);let i=$c.x.toFixed(4),t=$c.y.toFixed(4),e=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function Fx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Bx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Da(i){return i!==""}function L0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function D0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(i){return i.replace(Ox,kx)}var zx=new Map;function kx(i,t){let e=be[t];if(e===void 0){let n=zx.get(t);if(n!==void 0)e=be[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yu(e)}var Vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function U0(i){return i.replace(Vx,Gx)}function Gx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function N0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Hx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===xu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Md?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function Wx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qs:case tr:t="ENVMAP_TYPE_CUBE";break;case Ea:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===tr&&(t="ENVMAP_MODE_REFRACTION"),t}function qx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lc:t="ENVMAP_BLENDING_MULTIPLY";break;case kd:t="ENVMAP_BLENDING_MIX";break;case Vd:t="ENVMAP_BLENDING_ADD";break}return t}function Yx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Zx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Hx(e),c=Wx(e),h=Xx(e),u=qx(e),f=Yx(e),d=Nx(e),p=Fx(r),x=s.createProgram(),m,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Da).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Da).join(`
`),g.length>0&&(g+=`
`)):(m=[N0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),g=[N0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rs?"#define TONE_MAPPING":"",e.toneMapping!==rs?be.tonemapping_pars_fragment:"",e.toneMapping!==rs?Dx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,Lx("linearToOutputTexel",e.outputColorSpace),Ux(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Da).join(`
`)),o=Yu(o),o=L0(o,e),o=D0(o,e),a=Yu(a),a=L0(a,e),a=D0(a,e),o=U0(o),a=U0(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=y+m+o,M=y+g+a,S=C0(s,s.VERTEX_SHADER,_),A=C0(s,s.FRAGMENT_SHADER,M);s.attachShader(x,S),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(A)||"",V=L.trim(),O=D.trim(),F=N.trim(),k=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,A);else{let it=P0(s,S,"vertex"),ot=P0(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+it+`
`+ot)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(O===""||F==="")&&(Y=!1);Y&&(R.diagnostics={runnable:k,programLog:V,vertexShader:{log:O,prefix:m},fragmentShader:{log:F,prefix:g}})}s.deleteShader(S),s.deleteShader(A),w=new co(s,x),v=Bx(s,x)}let w;this.getUniforms=function(){return w===void 0&&b(this),w};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(x,Rx)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=A,this}var Jx=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ju(t),e.set(t,n)),n}},Ju=class{constructor(t){this.id=Jx++,this.code=t,this.usedTimes=0}};function $x(i,t,e,n,s,r,o){let a=new ta,l=new Zu,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,T,R,L,D){let N=L.fog,V=D.geometry,O=v.isMeshStandardMaterial?L.environment:null,F=(v.isMeshStandardMaterial?e:t).get(v.envMap||O),k=F&&F.mapping===Ea?F.image.height:null,Y=p[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let it=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ot=it!==void 0?it.length:0,ut=0;V.morphAttributes.position!==void 0&&(ut=1),V.morphAttributes.normal!==void 0&&(ut=2),V.morphAttributes.color!==void 0&&(ut=3);let At,Ot,Zt,nt;if(Y){let Le=Oi[Y];At=Le.vertexShader,Ot=Le.fragmentShader}else At=v.vertexShader,Ot=v.fragmentShader,l.update(v),Zt=l.getVertexShaderID(v),nt=l.getFragmentShaderID(v);let rt=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),jt=D.isInstancedMesh===!0,Rt=D.isBatchedMesh===!0,te=!!v.map,ke=!!v.matcap,P=!!F,q=!!v.aoMap,et=!!v.lightMap,W=!!v.bumpMap,$=!!v.normalMap,Ct=!!v.displacementMap,ht=!!v.emissiveMap,Z=!!v.metalnessMap,Ht=!!v.roughnessMap,vt=v.anisotropy>0,I=v.clearcoat>0,E=v.dispersion>0,G=v.iridescence>0,J=v.sheen>0,st=v.transmission>0,Q=vt&&!!v.anisotropyMap,kt=I&&!!v.clearcoatMap,Mt=I&&!!v.clearcoatNormalMap,Wt=I&&!!v.clearcoatRoughnessMap,Jt=G&&!!v.iridescenceMap,mt=G&&!!v.iridescenceThicknessMap,Pt=J&&!!v.sheenColorMap,re=J&&!!v.sheenRoughnessMap,$t=!!v.specularMap,Lt=!!v.specularColorMap,_e=!!v.specularIntensityMap,z=st&&!!v.transmissionMap,xt=st&&!!v.thicknessMap,St=!!v.gradientMap,zt=!!v.alphaMap,dt=v.alphaTest>0,lt=!!v.alphaHash,qt=!!v.extensions,me=rs;v.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(me=i.toneMapping);let Ge={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:At,fragmentShader:Ot,defines:v.defines,customVertexShaderID:Zt,customFragmentShaderID:nt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Rt,batchingColor:Rt&&D._colorsTexture!==null,instancing:jt,instancingColor:jt&&D.instanceColor!==null,instancingMorph:jt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Xs,alphaToCoverage:!!v.alphaToCoverage,map:te,matcap:ke,envMap:P,envMapMode:P&&F.mapping,envMapCubeUVHeight:k,aoMap:q,lightMap:et,bumpMap:W,normalMap:$,displacementMap:f&&Ct,emissiveMap:ht,normalMapObjectSpace:$&&v.normalMapType===jd,normalMapTangentSpace:$&&v.normalMapType===Yc,metalnessMap:Z,roughnessMap:Ht,anisotropy:vt,anisotropyMap:Q,clearcoat:I,clearcoatMap:kt,clearcoatNormalMap:Mt,clearcoatRoughnessMap:Wt,dispersion:E,iridescence:G,iridescenceMap:Jt,iridescenceThicknessMap:mt,sheen:J,sheenColorMap:Pt,sheenRoughnessMap:re,specularMap:$t,specularColorMap:Lt,specularIntensityMap:_e,transmission:st,transmissionMap:z,thicknessMap:xt,gradientMap:St,opaque:v.transparent===!1&&v.blending===Hs&&v.alphaToCoverage===!1,alphaMap:zt,alphaTest:dt,alphaHash:lt,combine:v.combine,mapUv:te&&x(v.map.channel),aoMapUv:q&&x(v.aoMap.channel),lightMapUv:et&&x(v.lightMap.channel),bumpMapUv:W&&x(v.bumpMap.channel),normalMapUv:$&&x(v.normalMap.channel),displacementMapUv:Ct&&x(v.displacementMap.channel),emissiveMapUv:ht&&x(v.emissiveMap.channel),metalnessMapUv:Z&&x(v.metalnessMap.channel),roughnessMapUv:Ht&&x(v.roughnessMap.channel),anisotropyMapUv:Q&&x(v.anisotropyMap.channel),clearcoatMapUv:kt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Wt&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Jt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:re&&x(v.sheenRoughnessMap.channel),specularMapUv:$t&&x(v.specularMap.channel),specularColorMapUv:Lt&&x(v.specularColorMap.channel),specularIntensityMapUv:_e&&x(v.specularIntensityMap.channel),transmissionMapUv:z&&x(v.transmissionMap.channel),thicknessMapUv:xt&&x(v.thicknessMap.channel),alphaMapUv:zt&&x(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&($||vt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(te||zt),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Et,skinning:D.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:ut,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:te&&v.map.isVideoTexture===!0&&Re.getTransfer(v.map.colorSpace)===Fe,decodeVideoTextureEmissive:ht&&v.emissiveMap.isVideoTexture===!0&&Re.getTransfer(v.emissiveMap.colorSpace)===Fe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===De,flipSided:v.side===on,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:qt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&v.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function g(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)T.push(R),T.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(y(T,v),_(T,v),T.push(i.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function y(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function _(v,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),v.push(a.mask)}function M(v){let T=p[v.type],R;if(T){let L=Oi[T];R=c0.clone(L.uniforms)}else R=v.uniforms;return R}function S(v,T){let R;for(let L=0,D=h.length;L<D;L++){let N=h[L];if(N.cacheKey===T){R=N,++R.usedTimes;break}}return R===void 0&&(R=new Zx(i,T,v,r),h.push(R)),R}function A(v){if(--v.usedTimes===0){let T=h.indexOf(v);h[T]=h[h.length-1],h.pop(),v.destroy()}}function b(v){l.remove(v)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:M,acquireProgram:S,releaseProgram:A,releaseShaderCache:b,programs:h,dispose:w}}function Kx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function F0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function B0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,p,x,m){let g=i[t];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:m},i[t]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=x,g.group=m),t++,g}function a(u,f,d,p,x,m){let g=o(u,f,d,p,x,m);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):e.push(g)}function l(u,f,d,p,x,m){let g=o(u,f,d,p,x,m);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}function c(u,f){e.length>1&&e.sort(u||jx),n.length>1&&n.sort(f||F0),s.length>1&&s.sort(f||F0)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Qx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new B0,i.set(n,[o])):s>=r.length?(o=new B0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function t_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Qt};break;case"SpotLight":e={position:new U,direction:new U,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function e_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var n_=0;function i_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function s_(i){let t=new t_,e=e_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new Ie,o=new Ie;function a(c){let h=0,u=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,y=0,_=0,M=0,S=0,A=0,b=0;c.sort(i_);for(let v=0,T=c.length;v<T;v++){let R=c[v],L=R.color,D=R.intensity,N=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*D,u+=L.g*D,f+=L.b*D;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],D);b++}else if(R.isDirectionalLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let F=R.shadow,k=e.get(R);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=R.shadow.matrix,y++}n.directional[d]=O,d++}else if(R.isSpotLight){let O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(L).multiplyScalar(D),O.distance=N,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[x]=O;let F=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,F.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[x]=F.matrix,R.castShadow){let k=e.get(R);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=V,M++}x++}else if(R.isRectAreaLight){let O=t.get(R);O.color.copy(L).multiplyScalar(D),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=O,m++}else if(R.isPointLight){let O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let F=R.shadow,k=e.get(R);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,k.shadowCameraNear=F.camera.near,k.shadowCameraFar=F.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=R.shadow.matrix,_++}n.point[p]=O,p++}else if(R.isHemisphereLight){let O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(D),O.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[g]=O,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let w=n.hash;(w.directionalLength!==d||w.pointLength!==p||w.spotLength!==x||w.rectAreaLength!==m||w.hemiLength!==g||w.numDirectionalShadows!==y||w.numPointShadows!==_||w.numSpotShadows!==M||w.numSpotMaps!==S||w.numLightProbes!==b)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=M+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=b,w.directionalLength=d,w.pointLength=p,w.spotLength=x,w.rectAreaLength=m,w.hemiLength=g,w.numDirectionalShadows=y,w.numPointShadows=_,w.numSpotShadows=M,w.numSpotMaps=S,w.numLightProbes=b,n.version=n_++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=h.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){let _=c[g];if(_.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(_.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let M=n.rectArea[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function O0(i){let t=new s_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function r_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new O0(i),t.set(s,[a])):r>=o.length?(a=new O0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var o_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function l_(i,t,e){let n=new Kr,s=new _t,r=new _t,o=new Ke,a=new Gl({depthPacking:Kd}),l=new Hl,c={},h=e.maxTextureSize,u={[Qi]:on,[on]:Qi,[De]:De},f=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:o_,fragmentShader:a_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new we;p.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qe(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xu;let g=this.type;this.render=function(A,b,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let v=i.getRenderTarget(),T=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ss),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=g!==Bi&&this.type===Bi,N=g===Bi&&this.type!==Bi;for(let V=0,O=A.length;V<O;V++){let F=A[V],k=F.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Y=k.getFrameExtents();if(s.multiply(Y),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,k.mapSize.y=r.y)),k.map===null||D===!0||N===!0){let ot=this.type!==Bi?{minFilter:Pn,magFilter:Pn}:{};k.map!==null&&k.map.dispose(),k.map=new jn(s.x,s.y,ot),k.map.texture.name=F.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let it=k.getViewportCount();for(let ot=0;ot<it;ot++){let ut=k.getViewport(ot);o.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),L.viewport(o),k.updateMatrices(F,ot),n=k.getFrustum(),M(b,w,k.camera,F,this.type)}k.isPointLightShadow!==!0&&this.type===Bi&&y(k,w),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(v,T,R)};function y(A,b){let w=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new jn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(b,null,w,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(b,null,w,d,x,null)}function _(A,b,w,v){let T=null,R=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)T=R;else if(T=w.isPointLight===!0?l:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let L=T.uuid,D=b.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let V=N[D];V===void 0&&(V=T.clone(),N[D]=V,b.addEventListener("dispose",S)),T=V}if(T.visible=b.visible,T.wireframe=b.wireframe,v===Bi?T.side=b.shadowSide!==null?b.shadowSide:b.side:T.side=b.shadowSide!==null?b.shadowSide:u[b.side],T.alphaMap=b.alphaMap,T.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,T.map=b.map,T.clipShadows=b.clipShadows,T.clippingPlanes=b.clippingPlanes,T.clipIntersection=b.clipIntersection,T.displacementMap=b.displacementMap,T.displacementScale=b.displacementScale,T.displacementBias=b.displacementBias,T.wireframeLinewidth=b.wireframeLinewidth,T.linewidth=b.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=i.properties.get(T);L.light=w}return T}function M(A,b,w,v,T){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&T===Bi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let D=t.update(A),N=A.material;if(Array.isArray(N)){let V=D.groups;for(let O=0,F=V.length;O<F;O++){let k=V[O],Y=N[k.materialIndex];if(Y&&Y.visible){let it=_(A,Y,v,T);A.onBeforeShadow(i,A,b,w,D,it,k),i.renderBufferDirect(w,null,D,it,A,k),A.onAfterShadow(i,A,b,w,D,it,k)}}}else if(N.visible){let V=_(A,N,v,T);A.onBeforeShadow(i,A,b,w,D,V,null),i.renderBufferDirect(w,null,D,V,A,null),A.onAfterShadow(i,A,b,w,D,V,null)}}let L=A.children;for(let D=0,N=L.length;D<N;D++)M(L[D],b,w,v,T)}function S(A){A.target.removeEventListener("dispose",S);for(let w in c){let v=c[w],T=A.target.uuid;T in v&&(v[T].dispose(),delete v[T])}}}var c_={[ec]:nc,[ic]:oc,[sc]:ac,[Ws]:rc,[nc]:ec,[oc]:ic,[ac]:sc,[rc]:Ws};function h_(i,t){function e(){let z=!1,xt=new Ke,St=null,zt=new Ke(0,0,0,0);return{setMask:function(dt){St!==dt&&!z&&(i.colorMask(dt,dt,dt,dt),St=dt)},setLocked:function(dt){z=dt},setClear:function(dt,lt,qt,me,Ge){Ge===!0&&(dt*=me,lt*=me,qt*=me),xt.set(dt,lt,qt,me),zt.equals(xt)===!1&&(i.clearColor(dt,lt,qt,me),zt.copy(xt))},reset:function(){z=!1,St=null,zt.set(-1,0,0,0)}}}function n(){let z=!1,xt=!1,St=null,zt=null,dt=null;return{setReversed:function(lt){if(xt!==lt){let qt=t.get("EXT_clip_control");lt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),xt=lt;let me=dt;dt=null,this.setClear(me)}},getReversed:function(){return xt},setTest:function(lt){lt?rt(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(lt){St!==lt&&!z&&(i.depthMask(lt),St=lt)},setFunc:function(lt){if(xt&&(lt=c_[lt]),zt!==lt){switch(lt){case ec:i.depthFunc(i.NEVER);break;case nc:i.depthFunc(i.ALWAYS);break;case ic:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case sc:i.depthFunc(i.EQUAL);break;case rc:i.depthFunc(i.GEQUAL);break;case oc:i.depthFunc(i.GREATER);break;case ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}zt=lt}},setLocked:function(lt){z=lt},setClear:function(lt){dt!==lt&&(xt&&(lt=1-lt),i.clearDepth(lt),dt=lt)},reset:function(){z=!1,St=null,zt=null,dt=null,xt=!1}}}function s(){let z=!1,xt=null,St=null,zt=null,dt=null,lt=null,qt=null,me=null,Ge=null;return{setTest:function(Le){z||(Le?rt(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(Le){xt!==Le&&!z&&(i.stencilMask(Le),xt=Le)},setFunc:function(Le,Xi,Pi){(St!==Le||zt!==Xi||dt!==Pi)&&(i.stencilFunc(Le,Xi,Pi),St=Le,zt=Xi,dt=Pi)},setOp:function(Le,Xi,Pi){(lt!==Le||qt!==Xi||me!==Pi)&&(i.stencilOp(Le,Xi,Pi),lt=Le,qt=Xi,me=Pi)},setLocked:function(Le){z=Le},setClear:function(Le){Ge!==Le&&(i.clearStencil(Le),Ge=Le)},reset:function(){z=!1,xt=null,St=null,zt=null,dt=null,lt=null,qt=null,me=null,Ge=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,m=null,g=null,y=null,_=null,M=null,S=null,A=null,b=new Qt(0,0,0),w=0,v=!1,T=null,R=null,L=null,D=null,N=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,F=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=F>=1):k.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=F>=2);let Y=null,it={},ot=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),At=new Ke().fromArray(ot),Ot=new Ke().fromArray(ut);function Zt(z,xt,St,zt){let dt=new Uint8Array(4),lt=i.createTexture();i.bindTexture(z,lt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<St;qt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,zt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(xt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return lt}let nt={};nt[i.TEXTURE_2D]=Zt(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=Zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=Zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=Zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(Ws),W(!1),$(gu),rt(i.CULL_FACE),q(ss);function rt(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Et(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function jt(z,xt){return u[z]!==xt?(i.bindFramebuffer(z,xt),u[z]=xt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=xt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=xt),!0):!1}function Rt(z,xt){let St=d,zt=!1;if(z){St=f.get(xt),St===void 0&&(St=[],f.set(xt,St));let dt=z.textures;if(St.length!==dt.length||St[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,qt=dt.length;lt<qt;lt++)St[lt]=i.COLOR_ATTACHMENT0+lt;St.length=dt.length,zt=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,zt=!0);zt&&i.drawBuffers(St)}function te(z){return p!==z?(i.useProgram(z),p=z,!0):!1}let ke={[vs]:i.FUNC_ADD,[Sd]:i.FUNC_SUBTRACT,[Td]:i.FUNC_REVERSE_SUBTRACT};ke[wd]=i.MIN,ke[Ad]=i.MAX;let P={[Ed]:i.ZERO,[Rd]:i.ONE,[Cd]:i.SRC_COLOR,[Cl]:i.SRC_ALPHA,[Nd]:i.SRC_ALPHA_SATURATE,[Dd]:i.DST_COLOR,[Pd]:i.DST_ALPHA,[Id]:i.ONE_MINUS_SRC_COLOR,[Il]:i.ONE_MINUS_SRC_ALPHA,[Ud]:i.ONE_MINUS_DST_COLOR,[Ld]:i.ONE_MINUS_DST_ALPHA,[Fd]:i.CONSTANT_COLOR,[Bd]:i.ONE_MINUS_CONSTANT_COLOR,[Od]:i.CONSTANT_ALPHA,[zd]:i.ONE_MINUS_CONSTANT_ALPHA};function q(z,xt,St,zt,dt,lt,qt,me,Ge,Le){if(z===ss){x===!0&&(Et(i.BLEND),x=!1);return}if(x===!1&&(rt(i.BLEND),x=!0),z!==bd){if(z!==m||Le!==v){if((g!==vs||M!==vs)&&(i.blendEquation(i.FUNC_ADD),g=vs,M=vs),Le)switch(z){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case js:i.blendFunc(i.ONE,i.ONE);break;case _u:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _u:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,_=null,S=null,A=null,b.set(0,0,0),w=0,m=z,v=Le}return}dt=dt||xt,lt=lt||St,qt=qt||zt,(xt!==g||dt!==M)&&(i.blendEquationSeparate(ke[xt],ke[dt]),g=xt,M=dt),(St!==y||zt!==_||lt!==S||qt!==A)&&(i.blendFuncSeparate(P[St],P[zt],P[lt],P[qt]),y=St,_=zt,S=lt,A=qt),(me.equals(b)===!1||Ge!==w)&&(i.blendColor(me.r,me.g,me.b,Ge),b.copy(me),w=Ge),m=z,v=!1}function et(z,xt){z.side===De?Et(i.CULL_FACE):rt(i.CULL_FACE);let St=z.side===on;xt&&(St=!St),W(St),z.blending===Hs&&z.transparent===!1?q(ss):q(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let zt=z.stencilWrite;a.setTest(zt),zt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ht(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function W(z){T!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),T=z)}function $(z){z!==yd?(rt(i.CULL_FACE),z!==R&&(z===gu?i.cullFace(i.BACK):z===vd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),R=z}function Ct(z){z!==L&&(O&&i.lineWidth(z),L=z)}function ht(z,xt,St){z?(rt(i.POLYGON_OFFSET_FILL),(D!==xt||N!==St)&&(i.polygonOffset(xt,St),D=xt,N=St)):Et(i.POLYGON_OFFSET_FILL)}function Z(z){z?rt(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function Ht(z){z===void 0&&(z=i.TEXTURE0+V-1),Y!==z&&(i.activeTexture(z),Y=z)}function vt(z,xt,St){St===void 0&&(Y===null?St=i.TEXTURE0+V-1:St=Y);let zt=it[St];zt===void 0&&(zt={type:void 0,texture:void 0},it[St]=zt),(zt.type!==z||zt.texture!==xt)&&(Y!==St&&(i.activeTexture(St),Y=St),i.bindTexture(z,xt||nt[z]),zt.type=z,zt.texture=xt)}function I(){let z=it[Y];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Mt(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Wt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Jt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function mt(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(z){At.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),At.copy(z))}function re(z){Ot.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Ot.copy(z))}function $t(z,xt){let St=c.get(xt);St===void 0&&(St=new WeakMap,c.set(xt,St));let zt=St.get(z);zt===void 0&&(zt=i.getUniformBlockIndex(xt,z.name),St.set(z,zt))}function Lt(z,xt){let zt=c.get(xt).get(z);l.get(xt)!==zt&&(i.uniformBlockBinding(xt,zt,z.__bindingPointIndex),l.set(xt,zt))}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Y=null,it={},u={},f=new WeakMap,d=[],p=null,x=!1,m=null,g=null,y=null,_=null,M=null,S=null,A=null,b=new Qt(0,0,0),w=0,v=!1,T=null,R=null,L=null,D=null,N=null,At.set(0,0,i.canvas.width,i.canvas.height),Ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:Et,bindFramebuffer:jt,drawBuffers:Rt,useProgram:te,setBlending:q,setMaterial:et,setFlipSided:W,setCullFace:$,setLineWidth:Ct,setPolygonOffset:ht,setScissorTest:Z,activeTexture:Ht,bindTexture:vt,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:G,texImage2D:Jt,texImage3D:mt,updateUBOMapping:$t,uniformBlockBinding:Lt,texStorage2D:Mt,texStorage3D:Wt,texSubImage2D:J,texSubImage3D:st,compressedTexSubImage2D:Q,compressedTexSubImage3D:kt,scissor:Pt,viewport:re,reset:_e}}function u_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,E){return d?new OffscreenCanvas(I,E):Ko("canvas")}function x(I,E,G){let J=1,st=vt(I);if((st.width>G||st.height>G)&&(J=G/Math.max(st.width,st.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Q=Math.floor(J*st.width),kt=Math.floor(J*st.height);u===void 0&&(u=p(Q,kt));let Mt=E?p(Q,kt):u;return Mt.width=Q,Mt.height=kt,Mt.getContext("2d").drawImage(I,0,0,Q,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Q+"x"+kt+")."),Mt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),I;return I}function m(I){return I.generateMipmaps}function g(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,E,G,J,st=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=E;if(E===i.RED&&(G===i.FLOAT&&(Q=i.R32F),G===i.HALF_FLOAT&&(Q=i.R16F),G===i.UNSIGNED_BYTE&&(Q=i.R8)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.R8UI),G===i.UNSIGNED_SHORT&&(Q=i.R16UI),G===i.UNSIGNED_INT&&(Q=i.R32UI),G===i.BYTE&&(Q=i.R8I),G===i.SHORT&&(Q=i.R16I),G===i.INT&&(Q=i.R32I)),E===i.RG&&(G===i.FLOAT&&(Q=i.RG32F),G===i.HALF_FLOAT&&(Q=i.RG16F),G===i.UNSIGNED_BYTE&&(Q=i.RG8)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RG8UI),G===i.UNSIGNED_SHORT&&(Q=i.RG16UI),G===i.UNSIGNED_INT&&(Q=i.RG32UI),G===i.BYTE&&(Q=i.RG8I),G===i.SHORT&&(Q=i.RG16I),G===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),G===i.UNSIGNED_INT&&(Q=i.RGB32UI),G===i.BYTE&&(Q=i.RGB8I),G===i.SHORT&&(Q=i.RGB16I),G===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),G===i.UNSIGNED_INT&&(Q=i.RGBA32UI),G===i.BYTE&&(Q=i.RGBA8I),G===i.SHORT&&(Q=i.RGBA16I),G===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){let kt=st?Jo:Re.getTransfer(J);G===i.FLOAT&&(Q=i.RGBA32F),G===i.HALF_FLOAT&&(Q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Q=kt===Fe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function M(I,E){let G;return I?E===null||E===Ts||E===ro?G=i.DEPTH24_STENCIL8:E===Ti?G=i.DEPTH32F_STENCIL8:E===io&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ts||E===ro?G=i.DEPTH_COMPONENT24:E===Ti?G=i.DEPTH_COMPONENT32F:E===io&&(G=i.DEPTH_COMPONENT16),G}function S(I,E){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Pn&&I.minFilter!==mi?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function A(I){let E=I.target;E.removeEventListener("dispose",A),w(E),E.isVideoTexture&&h.delete(E)}function b(I){let E=I.target;E.removeEventListener("dispose",b),T(E)}function w(I){let E=n.get(I);if(E.__webglInit===void 0)return;let G=I.source,J=f.get(G);if(J){let st=J[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&v(I),Object.keys(J).length===0&&f.delete(G)}n.remove(I)}function v(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let G=I.source,J=f.get(G);delete J[E.__cacheKey],o.memory.textures--}function T(I){let E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let st=0;st<E.__webglFramebuffer[J].length;st++)i.deleteFramebuffer(E.__webglFramebuffer[J][st]);else i.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)i.deleteFramebuffer(E.__webglFramebuffer[J]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let G=I.textures;for(let J=0,st=G.length;J<st;J++){let Q=n.get(G[J]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(G[J])}n.remove(I)}let R=0;function L(){R=0}function D(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function N(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function V(I,E){let G=n.get(I);if(I.isVideoTexture&&Z(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let J=I.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(G,I,E);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function O(I,E){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){nt(G,I,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function F(I,E){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){nt(G,I,E);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function k(I,E){let G=n.get(I);if(I.version>0&&G.__version!==I.version){rt(G,I,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}let Y={[_n]:i.REPEAT,[ys]:i.CLAMP_TO_EDGE,[Pl]:i.MIRRORED_REPEAT},it={[Pn]:i.NEAREST,[Jd]:i.NEAREST_MIPMAP_NEAREST,[Ra]:i.NEAREST_MIPMAP_LINEAR,[mi]:i.LINEAR,[uc]:i.LINEAR_MIPMAP_NEAREST,[Ss]:i.LINEAR_MIPMAP_LINEAR},ot={[Qd]:i.NEVER,[r0]:i.ALWAYS,[t0]:i.LESS,[Ru]:i.LEQUAL,[e0]:i.EQUAL,[s0]:i.GEQUAL,[n0]:i.GREATER,[i0]:i.NOTEQUAL};function ut(I,E){if(E.type===Ti&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===mi||E.magFilter===uc||E.magFilter===Ra||E.magFilter===Ss||E.minFilter===mi||E.minFilter===uc||E.minFilter===Ra||E.minFilter===Ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Y[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Y[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Y[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,it[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,it[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ot[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Pn||E.minFilter!==Ra&&E.minFilter!==Ss||E.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function At(I,E){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",A));let J=E.source,st=f.get(J);st===void 0&&(st={},f.set(J,st));let Q=N(E);if(Q!==I.__cacheKey){st[Q]===void 0&&(st[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),st[Q].usedTimes++;let kt=st[I.__cacheKey];kt!==void 0&&(st[I.__cacheKey].usedTimes--,kt.usedTimes===0&&v(E)),I.__cacheKey=Q,I.__webglTexture=st[Q].texture}return G}function Ot(I,E,G){return Math.floor(Math.floor(I/G)/E)}function Zt(I,E,G,J){let Q=I.updateRanges;if(Q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,G,J,E.data);else{Q.sort((mt,Pt)=>mt.start-Pt.start);let kt=0;for(let mt=1;mt<Q.length;mt++){let Pt=Q[kt],re=Q[mt],$t=Pt.start+Pt.count,Lt=Ot(re.start,E.width,4),_e=Ot(Pt.start,E.width,4);re.start<=$t+1&&Lt===_e&&Ot(re.start+re.count-1,E.width,4)===Lt?Pt.count=Math.max(Pt.count,re.start+re.count-Pt.start):(++kt,Q[kt]=re)}Q.length=kt+1;let Mt=i.getParameter(i.UNPACK_ROW_LENGTH),Wt=i.getParameter(i.UNPACK_SKIP_PIXELS),Jt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let mt=0,Pt=Q.length;mt<Pt;mt++){let re=Q[mt],$t=Math.floor(re.start/4),Lt=Math.ceil(re.count/4),_e=$t%E.width,z=Math.floor($t/E.width),xt=Lt,St=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,_e,z,xt,St,G,J,E.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Mt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Jt)}}function nt(I,E,G){let J=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=i.TEXTURE_3D);let st=At(I,E),Q=E.source;e.bindTexture(J,I.__webglTexture,i.TEXTURE0+G);let kt=n.get(Q);if(Q.version!==kt.__version||st===!0){e.activeTexture(i.TEXTURE0+G);let Mt=Re.getPrimaries(Re.workingColorSpace),Wt=E.colorSpace===os?null:Re.getPrimaries(E.colorSpace),Jt=E.colorSpace===os||Mt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let mt=x(E.image,!1,s.maxTextureSize);mt=Ht(E,mt);let Pt=r.convert(E.format,E.colorSpace),re=r.convert(E.type),$t=_(E.internalFormat,Pt,re,E.colorSpace,E.isVideoTexture);ut(J,E);let Lt,_e=E.mipmaps,z=E.isVideoTexture!==!0,xt=kt.__version===void 0||st===!0,St=Q.dataReady,zt=S(E,mt);if(E.isDepthTexture)$t=M(E.format===oo,E.type),xt&&(z?e.texStorage2D(i.TEXTURE_2D,1,$t,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,$t,mt.width,mt.height,0,Pt,re,null));else if(E.isDataTexture)if(_e.length>0){z&&xt&&e.texStorage2D(i.TEXTURE_2D,zt,$t,_e[0].width,_e[0].height);for(let dt=0,lt=_e.length;dt<lt;dt++)Lt=_e[dt],z?St&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Lt.width,Lt.height,Pt,re,Lt.data):e.texImage2D(i.TEXTURE_2D,dt,$t,Lt.width,Lt.height,0,Pt,re,Lt.data);E.generateMipmaps=!1}else z?(xt&&e.texStorage2D(i.TEXTURE_2D,zt,$t,mt.width,mt.height),St&&Zt(E,mt,Pt,re)):e.texImage2D(i.TEXTURE_2D,0,$t,mt.width,mt.height,0,Pt,re,mt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){z&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,$t,_e[0].width,_e[0].height,mt.depth);for(let dt=0,lt=_e.length;dt<lt;dt++)if(Lt=_e[dt],E.format!==ei)if(Pt!==null)if(z){if(St)if(E.layerUpdates.size>0){let qt=Bu(Lt.width,Lt.height,E.format,E.type);for(let me of E.layerUpdates){let Ge=Lt.data.subarray(me*qt/Lt.data.BYTES_PER_ELEMENT,(me+1)*qt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,me,Lt.width,Lt.height,1,Pt,Ge)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Lt.width,Lt.height,mt.depth,Pt,Lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,$t,Lt.width,Lt.height,mt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Lt.width,Lt.height,mt.depth,Pt,re,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,$t,Lt.width,Lt.height,mt.depth,0,Pt,re,Lt.data)}else{z&&xt&&e.texStorage2D(i.TEXTURE_2D,zt,$t,_e[0].width,_e[0].height);for(let dt=0,lt=_e.length;dt<lt;dt++)Lt=_e[dt],E.format!==ei?Pt!==null?z?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,Lt.width,Lt.height,Pt,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,$t,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?St&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Lt.width,Lt.height,Pt,re,Lt.data):e.texImage2D(i.TEXTURE_2D,dt,$t,Lt.width,Lt.height,0,Pt,re,Lt.data)}else if(E.isDataArrayTexture)if(z){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,$t,mt.width,mt.height,mt.depth),St)if(E.layerUpdates.size>0){let dt=Bu(mt.width,mt.height,E.format,E.type);for(let lt of E.layerUpdates){let qt=mt.data.subarray(lt*dt/mt.data.BYTES_PER_ELEMENT,(lt+1)*dt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,mt.width,mt.height,1,Pt,re,qt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Pt,re,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$t,mt.width,mt.height,mt.depth,0,Pt,re,mt.data);else if(E.isData3DTexture)z?(xt&&e.texStorage3D(i.TEXTURE_3D,zt,$t,mt.width,mt.height,mt.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Pt,re,mt.data)):e.texImage3D(i.TEXTURE_3D,0,$t,mt.width,mt.height,mt.depth,0,Pt,re,mt.data);else if(E.isFramebufferTexture){if(xt)if(z)e.texStorage2D(i.TEXTURE_2D,zt,$t,mt.width,mt.height);else{let dt=mt.width,lt=mt.height;for(let qt=0;qt<zt;qt++)e.texImage2D(i.TEXTURE_2D,qt,$t,dt,lt,0,Pt,re,null),dt>>=1,lt>>=1}}else if(_e.length>0){if(z&&xt){let dt=vt(_e[0]);e.texStorage2D(i.TEXTURE_2D,zt,$t,dt.width,dt.height)}for(let dt=0,lt=_e.length;dt<lt;dt++)Lt=_e[dt],z?St&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Pt,re,Lt):e.texImage2D(i.TEXTURE_2D,dt,$t,Pt,re,Lt);E.generateMipmaps=!1}else if(z){if(xt){let dt=vt(mt);e.texStorage2D(i.TEXTURE_2D,zt,$t,dt.width,dt.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,re,mt)}else e.texImage2D(i.TEXTURE_2D,0,$t,Pt,re,mt);m(E)&&g(J),kt.__version=Q.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function rt(I,E,G){if(E.image.length!==6)return;let J=At(I,E),st=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let Q=n.get(st);if(st.version!==Q.__version||J===!0){e.activeTexture(i.TEXTURE0+G);let kt=Re.getPrimaries(Re.workingColorSpace),Mt=E.colorSpace===os?null:Re.getPrimaries(E.colorSpace),Wt=E.colorSpace===os||kt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let Jt=E.isCompressedTexture||E.image[0].isCompressedTexture,mt=E.image[0]&&E.image[0].isDataTexture,Pt=[];for(let lt=0;lt<6;lt++)!Jt&&!mt?Pt[lt]=x(E.image[lt],!0,s.maxCubemapSize):Pt[lt]=mt?E.image[lt].image:E.image[lt],Pt[lt]=Ht(E,Pt[lt]);let re=Pt[0],$t=r.convert(E.format,E.colorSpace),Lt=r.convert(E.type),_e=_(E.internalFormat,$t,Lt,E.colorSpace),z=E.isVideoTexture!==!0,xt=Q.__version===void 0||J===!0,St=st.dataReady,zt=S(E,re);ut(i.TEXTURE_CUBE_MAP,E);let dt;if(Jt){z&&xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,_e,re.width,re.height);for(let lt=0;lt<6;lt++){dt=Pt[lt].mipmaps;for(let qt=0;qt<dt.length;qt++){let me=dt[qt];E.format!==ei?$t!==null?z?St&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,qt,0,0,me.width,me.height,$t,me.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,qt,_e,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,qt,0,0,me.width,me.height,$t,Lt,me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,qt,_e,me.width,me.height,0,$t,Lt,me.data)}}}else{if(dt=E.mipmaps,z&&xt){dt.length>0&&zt++;let lt=vt(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,_e,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(mt){z?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Pt[lt].width,Pt[lt].height,$t,Lt,Pt[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,_e,Pt[lt].width,Pt[lt].height,0,$t,Lt,Pt[lt].data);for(let qt=0;qt<dt.length;qt++){let Ge=dt[qt].image[lt].image;z?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,qt+1,0,0,Ge.width,Ge.height,$t,Lt,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,qt+1,_e,Ge.width,Ge.height,0,$t,Lt,Ge.data)}}else{z?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,$t,Lt,Pt[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,_e,$t,Lt,Pt[lt]);for(let qt=0;qt<dt.length;qt++){let me=dt[qt];z?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,qt+1,0,0,$t,Lt,me.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,qt+1,_e,$t,Lt,me.image[lt])}}}m(E)&&g(i.TEXTURE_CUBE_MAP),Q.__version=st.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Et(I,E,G,J,st,Q){let kt=r.convert(G.format,G.colorSpace),Mt=r.convert(G.type),Wt=_(G.internalFormat,kt,Mt,G.colorSpace),Jt=n.get(E),mt=n.get(G);if(mt.__renderTarget=E,!Jt.__hasExternalTextures){let Pt=Math.max(1,E.width>>Q),re=Math.max(1,E.height>>Q);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,Q,Wt,Pt,re,E.depth,0,kt,Mt,null):e.texImage2D(st,Q,Wt,Pt,re,0,kt,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ht(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,st,mt.__webglTexture,0,Ct(E)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,st,mt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(I,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let J=E.depthTexture,st=J&&J.isDepthTexture?J.type:null,Q=M(E.stencilBuffer,st),kt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=Ct(E);ht(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,Q,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,I)}else{let J=E.textures;for(let st=0;st<J.length;st++){let Q=J[st],kt=r.convert(Q.format,Q.colorSpace),Mt=r.convert(Q.type),Wt=_(Q.internalFormat,kt,Mt,Q.colorSpace),Jt=Ct(E);G&&ht(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Wt,E.width,E.height):ht(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,Wt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Wt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(E.depthTexture);J.__renderTarget=E,(!J.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),V(E.depthTexture,0);let st=J.__webglTexture,Q=Ct(E);if(E.depthTexture.format===Hr)ht(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(E.depthTexture.format===oo)ht(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function te(I){let E=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){let st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",st)};J.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=J}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let J=I.texture.mipmaps;J&&J.length>0?Rt(E.__webglFramebuffer[0],I):Rt(E.__webglFramebuffer,I)}else if(G){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=i.createRenderbuffer(),jt(E.__webglDepthbuffer[J],I,!1);else{let st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,Q)}}else{let J=I.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),jt(E.__webglDepthbuffer,I,!1);else{let st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,Q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(I,E,G){let J=n.get(I);E!==void 0&&Et(J.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&te(I)}function P(I){let E=I.texture,G=n.get(I),J=n.get(E);I.addEventListener("dispose",b);let st=I.textures,Q=I.isWebGLCubeRenderTarget===!0,kt=st.length>1;if(kt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=E.version,o.memory.textures++),Q){G.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[Mt]=[];for(let Wt=0;Wt<E.mipmaps.length;Wt++)G.__webglFramebuffer[Mt][Wt]=i.createFramebuffer()}else G.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let Mt=0;Mt<E.mipmaps.length;Mt++)G.__webglFramebuffer[Mt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(kt)for(let Mt=0,Wt=st.length;Mt<Wt;Mt++){let Jt=n.get(st[Mt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ht(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Mt=0;Mt<st.length;Mt++){let Wt=st[Mt];G.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Mt]);let Jt=r.convert(Wt.format,Wt.colorSpace),mt=r.convert(Wt.type),Pt=_(Wt.internalFormat,Jt,mt,Wt.colorSpace,I.isXRRenderTarget===!0),re=Ct(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Pt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,G.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),jt(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),ut(i.TEXTURE_CUBE_MAP,E);for(let Mt=0;Mt<6;Mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Wt=0;Wt<E.mipmaps.length;Wt++)Et(G.__webglFramebuffer[Mt][Wt],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Wt);else Et(G.__webglFramebuffer[Mt],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);m(E)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let Mt=0,Wt=st.length;Mt<Wt;Mt++){let Jt=st[Mt],mt=n.get(Jt),Pt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Pt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Pt,mt.__webglTexture),ut(Pt,Jt),Et(G.__webglFramebuffer,I,Jt,i.COLOR_ATTACHMENT0+Mt,Pt,0),m(Jt)&&g(Pt)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Mt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,J.__webglTexture),ut(Mt,E),E.mipmaps&&E.mipmaps.length>0)for(let Wt=0;Wt<E.mipmaps.length;Wt++)Et(G.__webglFramebuffer[Wt],I,E,i.COLOR_ATTACHMENT0,Mt,Wt);else Et(G.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,Mt,0);m(E)&&g(Mt),e.unbindTexture()}I.depthBuffer&&te(I)}function q(I){let E=I.textures;for(let G=0,J=E.length;G<J;G++){let st=E[G];if(m(st)){let Q=y(I),kt=n.get(st).__webglTexture;e.bindTexture(Q,kt),g(Q),e.unbindTexture()}}}let et=[],W=[];function $(I){if(I.samples>0){if(ht(I)===!1){let E=I.textures,G=I.width,J=I.height,st=i.COLOR_BUFFER_BIT,Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(I),Mt=E.length>1;if(Mt)for(let Jt=0;Jt<E.length;Jt++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);let Wt=I.texture.mipmaps;Wt&&Wt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Jt=0;Jt<E.length;Jt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Jt]);let mt=n.get(E[Jt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mt,0)}i.blitFramebuffer(0,0,G,J,0,0,G,J,st,i.NEAREST),l===!0&&(et.length=0,W.length=0,et.push(i.COLOR_ATTACHMENT0+Jt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(et.push(Q),W.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,W)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Jt=0;Jt<E.length;Jt++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Jt]);let mt=n.get(E[Jt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Jt,i.TEXTURE_2D,mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ct(I){return Math.min(s.maxSamples,I.samples)}function ht(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Z(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Ht(I,E){let G=I.colorSpace,J=I.format,st=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Xs&&G!==os&&(Re.getTransfer(G)===Fe?(J!==ei||st!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function vt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=O,this.setTexture3D=F,this.setTextureCube=k,this.rebindTextures=ke,this.setupRenderTarget=P,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=ht}function f_(i,t){function e(n,s=os){let r,o=Re.getTransfer(s);if(n===Si)return i.UNSIGNED_BYTE;if(n===dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mu)return i.BYTE;if(n===bu)return i.SHORT;if(n===io)return i.UNSIGNED_SHORT;if(n===fc)return i.INT;if(n===Ts)return i.UNSIGNED_INT;if(n===Ti)return i.FLOAT;if(n===so)return i.HALF_FLOAT;if(n===wu)return i.ALPHA;if(n===Au)return i.RGB;if(n===ei)return i.RGBA;if(n===Hr)return i.DEPTH_COMPONENT;if(n===oo)return i.DEPTH_STENCIL;if(n===mc)return i.RED;if(n===gc)return i.RED_INTEGER;if(n===Eu)return i.RG;if(n===xc)return i.RG_INTEGER;if(n===_c)return i.RGBA_INTEGER;if(n===Ca||n===Ia||n===Pa||n===La)if(o===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yc||n===vc||n===Mc||n===bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sc||n===Tc||n===wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sc||n===Tc)return o===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ac||n===Ec||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Uc||n===Nc||n===Fc||n===Bc||n===Oc||n===zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ac)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ec)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ic)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kc||n===Vc||n===Gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kc)return o===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hc||n===Wc||n===Xc||n===qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ro?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var d_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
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

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new En({vertexShader:d_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qe(new Me(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends ts{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new $u,g={},y=e.getContextAttributes(),_=null,M=null,S=[],A=[],b=new _t,w=null,v=new hn;v.viewport=new Ke;let T=new hn;T.viewport=new Ke;let R=[v,T],L=new tc,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let rt=S[nt];return rt===void 0&&(rt=new Zr,S[nt]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(nt){let rt=S[nt];return rt===void 0&&(rt=new Zr,S[nt]=rt),rt.getGripSpace()},this.getHand=function(nt){let rt=S[nt];return rt===void 0&&(rt=new Zr,S[nt]=rt),rt.getHandSpace()};function V(nt){let rt=A.indexOf(nt.inputSource);if(rt===-1)return;let Et=S[rt];Et!==void 0&&(Et.update(nt.inputSource,nt.frame,c||o),Et.dispatchEvent({type:nt.type,data:nt.inputSource}))}function O(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",F);for(let nt=0;nt<S.length;nt++){let rt=A[nt];rt!==null&&(A[nt]=null,S[nt].disconnect(rt))}D=null,N=null,m.reset();for(let nt in g)delete g[nt];t.setRenderTarget(_),d=null,f=null,u=null,s=null,M=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",O),s.addEventListener("inputsourceschange",F),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,jt=null,Rt=null;y.depth&&(Rt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=y.stencil?oo:Hr,jt=y.stencil?ro:Ts);let te={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(te),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new jn(f.textureWidth,f.textureHeight,{format:ei,type:Si,depthTexture:new ca(f.textureWidth,f.textureHeight,jt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Et={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new jn(d.framebufferWidth,d.framebufferHeight,{format:ei,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(nt){for(let rt=0;rt<nt.removed.length;rt++){let Et=nt.removed[rt],jt=A.indexOf(Et);jt>=0&&(A[jt]=null,S[jt].disconnect(Et))}for(let rt=0;rt<nt.added.length;rt++){let Et=nt.added[rt],jt=A.indexOf(Et);if(jt===-1){for(let te=0;te<S.length;te++)if(te>=A.length){A.push(Et),jt=te;break}else if(A[te]===null){A[te]=Et,jt=te;break}if(jt===-1)break}let Rt=S[jt];Rt&&Rt.connect(Et)}}let k=new U,Y=new U;function it(nt,rt,Et){k.setFromMatrixPosition(rt.matrixWorld),Y.setFromMatrixPosition(Et.matrixWorld);let jt=k.distanceTo(Y),Rt=rt.projectionMatrix.elements,te=Et.projectionMatrix.elements,ke=Rt[14]/(Rt[10]-1),P=Rt[14]/(Rt[10]+1),q=(Rt[9]+1)/Rt[5],et=(Rt[9]-1)/Rt[5],W=(Rt[8]-1)/Rt[0],$=(te[8]+1)/te[0],Ct=ke*W,ht=ke*$,Z=jt/(-W+$),Ht=Z*-W;if(rt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Ht),nt.translateZ(Z),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Rt[10]===-1)nt.projectionMatrix.copy(rt.projectionMatrix),nt.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let vt=ke+Z,I=P+Z,E=Ct-Ht,G=ht+(jt-Ht),J=q*P/I*vt,st=et*P/I*vt;nt.projectionMatrix.makePerspective(E,G,J,st,vt,I),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function ot(nt,rt){rt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(rt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let rt=nt.near,Et=nt.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),L.near=T.near=v.near=rt,L.far=T.far=v.far=Et,(D!==L.near||N!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,N=L.far),L.layers.mask=nt.layers.mask|6,v.layers.mask=L.layers.mask&3,T.layers.mask=L.layers.mask&5;let jt=nt.parent,Rt=L.cameras;ot(L,jt);for(let te=0;te<Rt.length;te++)ot(Rt[te],jt);Rt.length===2?it(L,v,T):L.projectionMatrix.copy(v.projectionMatrix),ut(nt,L,jt)};function ut(nt,rt,Et){Et===null?nt.matrix.copy(rt.matrixWorld):(nt.matrix.copy(Et.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(rt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(rt.projectionMatrix),nt.projectionMatrixInverse.copy(rt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=qs*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(nt){l=nt,f!==null&&(f.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(nt){return g[nt]};let At=null;function Ot(nt,rt){if(h=rt.getViewerPose(c||o),p=rt,h!==null){let Et=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let jt=!1;Et.length!==L.cameras.length&&(L.cameras.length=0,jt=!0);for(let P=0;P<Et.length;P++){let q=Et[P],et=null;if(d!==null)et=d.getViewport(q);else{let $=u.getViewSubImage(f,q);et=$.viewport,P===0&&(t.setRenderTargetTextures(M,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(M))}let W=R[P];W===void 0&&(W=new hn,W.layers.enable(P),W.viewport=new Ke,R[P]=W),W.matrix.fromArray(q.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(q.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(et.x,et.y,et.width,et.height),P===0&&(L.matrix.copy(W.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),jt===!0&&L.cameras.push(W)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let P=u.getDepthInformation(Et[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(Rt&&Rt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<Et.length;P++){let q=Et[P].camera;if(q){let et=g[q];et||(et=new ha,g[q]=et);let W=u.getCameraImage(q);et.sourceTexture=W}}}}for(let Et=0;Et<S.length;Et++){let jt=A[Et],Rt=S[Et];jt!==null&&Rt!==void 0&&Rt.update(jt,rt,c||o)}At&&At(nt,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),p=null}let Zt=new z0;Zt.setAnimationLoop(Ot),this.setAnimationLoop=function(nt){At=nt},this.dispose=function(){}}},ir=new Qn,m_=new Ie;function g_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Du(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,_,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===on&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===on&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),_=y.envMap,M=y.envMapRotation;_&&(m.envMap.value=_,ir.copy(M),ir.x*=-1,ir.y*=-1,ir.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),m.envMapRotation.value.setFromMatrix4(m_.makeRotationFromEuler(ir)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===on&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let M=_.program;n.uniformBlockBinding(y,M)}function c(y,_){let M=s[y.id];M===void 0&&(p(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",m));let S=_.program;n.updateUBOMapping(y,S);let A=t.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function h(y){let _=u();y.__bindingPointIndex=_;let M=i.createBuffer(),S=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,M),M}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],M=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,b=M.length;A<b;A++){let w=Array.isArray(M[A])?M[A]:[M[A]];for(let v=0,T=w.length;v<T;v++){let R=w[v];if(d(R,A,v,S)===!0){let L=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],N=0;for(let V=0;V<D.length;V++){let O=D[V],F=x(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,L+N,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,N),N+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,M,S){let A=y.value,b=_+"_"+M;if(S[b]===void 0)return typeof A=="number"||typeof A=="boolean"?S[b]=A:S[b]=A.clone(),!0;{let w=S[b];if(typeof A=="number"||typeof A=="boolean"){if(w!==A)return S[b]=A,!0}else if(w.equals(A)===!1)return w.copy(A),!0}return!1}function p(y){let _=y.uniforms,M=0,S=16;for(let b=0,w=_.length;b<w;b++){let v=Array.isArray(_[b])?_[b]:[_[b]];for(let T=0,R=v.length;T<R;T++){let L=v[T],D=Array.isArray(L.value)?L.value:[L.value];for(let N=0,V=D.length;N<V;N++){let O=D[N],F=x(O),k=M%S,Y=k%F.boundary,it=k+Y;M+=Y,it!==0&&S-it<F.storage&&(M+=S-it),L.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=F.storage}}}let A=M%S;return A>0&&(M+=S-A),y.__size=M,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:g}}var Kc=class{constructor(t={}){let{canvas:e=o0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,S=!1;this._outputColorSpace=wn;let A=0,b=0,w=null,v=-1,T=null,R=new Ke,L=new Ke,D=null,N=new Qt(0),V=0,O=e.width,F=e.height,k=1,Y=null,it=null,ot=new Ke(0,0,O,F),ut=new Ke(0,0,O,F),At=!1,Ot=new Kr,Zt=!1,nt=!1,rt=new Ie,Et=new U,jt=new Ke,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function ke(){return w===null?k:1}let P=n;function q(C,H){return e.getContext(C,H)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),P===null){let H="webgl2";if(P=q(H,C),P===null)throw q(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let et,W,$,Ct,ht,Z,Ht,vt,I,E,G,J,st,Q,kt,Mt,Wt,Jt,mt,Pt,re,$t,Lt,_e;function z(){et=new N3(P),et.init(),$t=new f_(P,et),W=new R3(P,et,t,$t),$=new h_(P,et),W.reversedDepthBuffer&&f&&$.buffers.depth.setReversed(!0),Ct=new O3(P),ht=new Kx,Z=new u_(P,et,$,ht,W,$t,Ct),Ht=new I3(M),vt=new U3(M),I=new W1(P),Lt=new A3(P,I),E=new F3(P,I,Ct,Lt),G=new k3(P,E,I,Ct),mt=new z3(P,W,Z),Mt=new C3(ht),J=new $x(M,Ht,vt,et,W,Lt,Mt),st=new g_(M,ht),Q=new Qx,kt=new r_(et),Jt=new w3(M,Ht,vt,$,G,d,l),Wt=new l_(M,G,W),_e=new x_(P,Ct,W,$),Pt=new E3(P,et,Ct),re=new B3(P,et,Ct),Ct.programs=J.programs,M.capabilities=W,M.extensions=et,M.properties=ht,M.renderLists=Q,M.shadowMap=Wt,M.state=$,M.info=Ct}z();let xt=new Ku(M,P);this.xr=xt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=et.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=et.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(O,F,!1))},this.getSize=function(C){return C.set(O,F)},this.setSize=function(C,H,K=!0){if(xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,F=H,e.width=Math.floor(C*k),e.height=Math.floor(H*k),K===!0&&(e.style.width=C+"px",e.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(O*k,F*k).floor()},this.setDrawingBufferSize=function(C,H,K){O=C,F=H,k=K,e.width=Math.floor(C*K),e.height=Math.floor(H*K),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(ot)},this.setViewport=function(C,H,K,j){C.isVector4?ot.set(C.x,C.y,C.z,C.w):ot.set(C,H,K,j),$.viewport(R.copy(ot).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(ut)},this.setScissor=function(C,H,K,j){C.isVector4?ut.set(C.x,C.y,C.z,C.w):ut.set(C,H,K,j),$.scissor(L.copy(ut).multiplyScalar(k).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(C){$.setScissorTest(At=C)},this.setOpaqueSort=function(C){Y=C},this.setTransparentSort=function(C){it=C},this.getClearColor=function(C){return C.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,K=!0){let j=0;if(C){let X=!1;if(w!==null){let gt=w.texture.format;X=gt===_c||gt===xc||gt===gc}if(X){let gt=w.texture.type,Dt=gt===Si||gt===Ts||gt===io||gt===ro||gt===dc||gt===pc,Xt=Jt.getClearColor(),Ft=Jt.getClearAlpha(),le=Xt.r,fe=Xt.g,ne=Xt.b;Dt?(p[0]=le,p[1]=fe,p[2]=ne,p[3]=Ft,P.clearBufferuiv(P.COLOR,0,p)):(x[0]=le,x[1]=fe,x[2]=ne,x[3]=Ft,P.clearBufferiv(P.COLOR,0,x))}else j|=P.COLOR_BUFFER_BIT}H&&(j|=P.DEPTH_BUFFER_BIT),K&&(j|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Jt.dispose(),Q.dispose(),kt.dispose(),ht.dispose(),Ht.dispose(),vt.dispose(),G.dispose(),Lt.dispose(),_e.dispose(),J.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",Pi),xt.removeEventListener("sessionend",Bf),Fs.stop()};function St(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let C=Ct.autoReset,H=Wt.enabled,K=Wt.autoUpdate,j=Wt.needsUpdate,X=Wt.type;z(),Ct.autoReset=C,Wt.enabled=H,Wt.autoUpdate=K,Wt.needsUpdate=j,Wt.type=X}function dt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function lt(C){let H=C.target;H.removeEventListener("dispose",lt),qt(H)}function qt(C){me(C),ht.remove(C)}function me(C){let H=ht.get(C).programs;H!==void 0&&(H.forEach(function(K){J.releaseProgram(K)}),C.isShaderMaterial&&J.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,K,j,X,gt){H===null&&(H=Rt);let Dt=X.isMesh&&X.matrixWorld.determinant()<0,Xt=mm(C,H,K,j,X);$.setMaterial(j,Dt);let Ft=K.index,le=1;if(j.wireframe===!0){if(Ft=E.getWireframeAttribute(K),Ft===void 0)return;le=2}let fe=K.drawRange,ne=K.attributes.position,Te=fe.start*le,ze=(fe.start+fe.count)*le;gt!==null&&(Te=Math.max(Te,gt.start*le),ze=Math.min(ze,(gt.start+gt.count)*le)),Ft!==null?(Te=Math.max(Te,0),ze=Math.min(ze,Ft.count)):ne!=null&&(Te=Math.max(Te,0),ze=Math.min(ze,ne.count));let je=ze-Te;if(je<0||je===1/0)return;Lt.setup(X,j,Xt,K,Ft);let We,Ve=Pt;if(Ft!==null&&(We=I.get(Ft),Ve=re,Ve.setIndex(We)),X.isMesh)j.wireframe===!0?($.setLineWidth(j.wireframeLinewidth*ke()),Ve.setMode(P.LINES)):Ve.setMode(P.TRIANGLES);else if(X.isLine){let oe=j.linewidth;oe===void 0&&(oe=1),$.setLineWidth(oe*ke()),X.isLineSegments?Ve.setMode(P.LINES):X.isLineLoop?Ve.setMode(P.LINE_LOOP):Ve.setMode(P.LINE_STRIP)}else X.isPoints?Ve.setMode(P.POINTS):X.isSprite&&Ve.setMode(P.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ve.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))Ve.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let oe=X._multiDrawStarts,Ze=X._multiDrawCounts,Ce=X._multiDrawCount,Un=Ft?I.get(Ft).bytesPerElement:1,Sr=ht.get(j).currentProgram.getUniforms();for(let Nn=0;Nn<Ce;Nn++)Sr.setValue(P,"_gl_DrawID",Nn),Ve.render(oe[Nn]/Un,Ze[Nn])}else if(X.isInstancedMesh)Ve.renderInstances(Te,je,X.count);else if(K.isInstancedBufferGeometry){let oe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ze=Math.min(K.instanceCount,oe);Ve.renderInstances(Te,je,Ze)}else Ve.render(Te,je)};function Ge(C,H,K){C.transparent===!0&&C.side===De&&C.forceSinglePass===!1?(C.side=on,C.needsUpdate=!0,tl(C,H,K),C.side=Qi,C.needsUpdate=!0,tl(C,H,K),C.side=De):tl(C,H,K)}this.compile=function(C,H,K=null){K===null&&(K=C),g=kt.get(K),g.init(H),_.push(g),K.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),C!==K&&C.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),g.setupLights();let j=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let gt=X.material;if(gt)if(Array.isArray(gt))for(let Dt=0;Dt<gt.length;Dt++){let Xt=gt[Dt];Ge(Xt,K,X),j.add(Xt)}else Ge(gt,K,X),j.add(gt)}),g=_.pop(),j},this.compileAsync=function(C,H,K=null){let j=this.compile(C,H,K);return new Promise(X=>{function gt(){if(j.forEach(function(Dt){ht.get(Dt).currentProgram.isReady()&&j.delete(Dt)}),j.size===0){X(C);return}setTimeout(gt,10)}et.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Le=null;function Xi(C){Le&&Le(C)}function Pi(){Fs.stop()}function Bf(){Fs.start()}let Fs=new z0;Fs.setAnimationLoop(Xi),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(C){Le=C,xt.setAnimationLoop(C),C===null?Fs.stop():Fs.start()},xt.addEventListener("sessionstart",Pi),xt.addEventListener("sessionend",Bf),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(H),H=xt.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,H,w),g=kt.get(C,_.length),g.init(H),_.push(g),rt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Ot.setFromProjectionMatrix(rt,pi,H.reversedDepth),nt=this.localClippingEnabled,Zt=Mt.init(this.clippingPlanes,nt),m=Q.get(C,y.length),m.init(),y.push(m),xt.enabled===!0&&xt.isPresenting===!0){let gt=M.xr.getDepthSensingMesh();gt!==null&&Ih(gt,H,-1/0,M.sortObjects)}Ih(C,H,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(Y,it),te=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,te&&Jt.addToRenderList(m,C),this.info.render.frame++,Zt===!0&&Mt.beginShadows();let K=g.state.shadowsArray;Wt.render(K,C,H),Zt===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,X=m.transmissive;if(g.setupLights(),H.isArrayCamera){let gt=H.cameras;if(X.length>0)for(let Dt=0,Xt=gt.length;Dt<Xt;Dt++){let Ft=gt[Dt];zf(j,X,C,Ft)}te&&Jt.render(C);for(let Dt=0,Xt=gt.length;Dt<Xt;Dt++){let Ft=gt[Dt];Of(m,C,Ft,Ft.viewport)}}else X.length>0&&zf(j,X,C,H),te&&Jt.render(C),Of(m,C,H);w!==null&&b===0&&(Z.updateMultisampleRenderTarget(w),Z.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(M,C,H),Lt.resetDefaultState(),v=-1,T=null,_.pop(),_.length>0?(g=_[_.length-1],Zt===!0&&Mt.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ih(C,H,K,j){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Ot.intersectsSprite(C)){j&&jt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(rt);let Dt=G.update(C),Xt=C.material;Xt.visible&&m.push(C,Dt,Xt,K,jt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Ot.intersectsObject(C))){let Dt=G.update(C),Xt=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),jt.copy(C.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),jt.copy(Dt.boundingSphere.center)),jt.applyMatrix4(C.matrixWorld).applyMatrix4(rt)),Array.isArray(Xt)){let Ft=Dt.groups;for(let le=0,fe=Ft.length;le<fe;le++){let ne=Ft[le],Te=Xt[ne.materialIndex];Te&&Te.visible&&m.push(C,Dt,Te,K,jt.z,ne)}}else Xt.visible&&m.push(C,Dt,Xt,K,jt.z,null)}}let gt=C.children;for(let Dt=0,Xt=gt.length;Dt<Xt;Dt++)Ih(gt[Dt],H,K,j)}function Of(C,H,K,j){let X=C.opaque,gt=C.transmissive,Dt=C.transparent;g.setupLightsView(K),Zt===!0&&Mt.setGlobalState(M.clippingPlanes,K),j&&$.viewport(R.copy(j)),X.length>0&&Qa(X,H,K),gt.length>0&&Qa(gt,H,K),Dt.length>0&&Qa(Dt,H,K),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function zf(C,H,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[j.id]===void 0&&(g.state.transmissionRenderTarget[j.id]=new jn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?so:Si,minFilter:Ss,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Re.workingColorSpace}));let gt=g.state.transmissionRenderTarget[j.id],Dt=j.viewport||R;gt.setSize(Dt.z*M.transmissionResolutionScale,Dt.w*M.transmissionResolutionScale);let Xt=M.getRenderTarget(),Ft=M.getActiveCubeFace(),le=M.getActiveMipmapLevel();M.setRenderTarget(gt),M.getClearColor(N),V=M.getClearAlpha(),V<1&&M.setClearColor(16777215,.5),M.clear(),te&&Jt.render(K);let fe=M.toneMapping;M.toneMapping=rs;let ne=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),g.setupLightsView(j),Zt===!0&&Mt.setGlobalState(M.clippingPlanes,j),Qa(C,K,j),Z.updateMultisampleRenderTarget(gt),Z.updateRenderTargetMipmap(gt),et.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let ze=0,je=H.length;ze<je;ze++){let We=H[ze],Ve=We.object,oe=We.geometry,Ze=We.material,Ce=We.group;if(Ze.side===De&&Ve.layers.test(j.layers)){let Un=Ze.side;Ze.side=on,Ze.needsUpdate=!0,kf(Ve,K,j,oe,Ze,Ce),Ze.side=Un,Ze.needsUpdate=!0,Te=!0}}Te===!0&&(Z.updateMultisampleRenderTarget(gt),Z.updateRenderTargetMipmap(gt))}M.setRenderTarget(Xt,Ft,le),M.setClearColor(N,V),ne!==void 0&&(j.viewport=ne),M.toneMapping=fe}function Qa(C,H,K){let j=H.isScene===!0?H.overrideMaterial:null;for(let X=0,gt=C.length;X<gt;X++){let Dt=C[X],Xt=Dt.object,Ft=Dt.geometry,le=Dt.group,fe=Dt.material;fe.allowOverride===!0&&j!==null&&(fe=j),Xt.layers.test(K.layers)&&kf(Xt,H,K,Ft,fe,le)}}function kf(C,H,K,j,X,gt){C.onBeforeRender(M,H,K,j,X,gt),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(M,H,K,j,C,gt),X.transparent===!0&&X.side===De&&X.forceSinglePass===!1?(X.side=on,X.needsUpdate=!0,M.renderBufferDirect(K,H,j,X,C,gt),X.side=Qi,X.needsUpdate=!0,M.renderBufferDirect(K,H,j,X,C,gt),X.side=De):M.renderBufferDirect(K,H,j,X,C,gt),C.onAfterRender(M,H,K,j,X,gt)}function tl(C,H,K){H.isScene!==!0&&(H=Rt);let j=ht.get(C),X=g.state.lights,gt=g.state.shadowsArray,Dt=X.state.version,Xt=J.getParameters(C,X.state,gt,H,K),Ft=J.getProgramCacheKey(Xt),le=j.programs;j.environment=C.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(C.isMeshStandardMaterial?vt:Ht).get(C.envMap||j.environment),j.envMapRotation=j.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,le===void 0&&(C.addEventListener("dispose",lt),le=new Map,j.programs=le);let fe=le.get(Ft);if(fe!==void 0){if(j.currentProgram===fe&&j.lightsStateVersion===Dt)return Gf(C,Xt),fe}else Xt.uniforms=J.getUniforms(C),C.onBeforeCompile(Xt,M),fe=J.acquireProgram(Xt,Ft),le.set(Ft,fe),j.uniforms=Xt.uniforms;let ne=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ne.clippingPlanes=Mt.uniform),Gf(C,Xt),j.needsLights=xm(C),j.lightsStateVersion=Dt,j.needsLights&&(ne.ambientLightColor.value=X.state.ambient,ne.lightProbe.value=X.state.probe,ne.directionalLights.value=X.state.directional,ne.directionalLightShadows.value=X.state.directionalShadow,ne.spotLights.value=X.state.spot,ne.spotLightShadows.value=X.state.spotShadow,ne.rectAreaLights.value=X.state.rectArea,ne.ltc_1.value=X.state.rectAreaLTC1,ne.ltc_2.value=X.state.rectAreaLTC2,ne.pointLights.value=X.state.point,ne.pointLightShadows.value=X.state.pointShadow,ne.hemisphereLights.value=X.state.hemi,ne.directionalShadowMap.value=X.state.directionalShadowMap,ne.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ne.spotShadowMap.value=X.state.spotShadowMap,ne.spotLightMatrix.value=X.state.spotLightMatrix,ne.spotLightMap.value=X.state.spotLightMap,ne.pointShadowMap.value=X.state.pointShadowMap,ne.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=fe,j.uniformsList=null,fe}function Vf(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=co.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Gf(C,H){let K=ht.get(C);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function mm(C,H,K,j,X){H.isScene!==!0&&(H=Rt),Z.resetTextureUnits();let gt=H.fog,Dt=j.isMeshStandardMaterial?H.environment:null,Xt=w===null?M.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Xs,Ft=(j.isMeshStandardMaterial?vt:Ht).get(j.envMap||Dt),le=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,fe=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ne=!!K.morphAttributes.position,Te=!!K.morphAttributes.normal,ze=!!K.morphAttributes.color,je=rs;j.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(je=M.toneMapping);let We=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ve=We!==void 0?We.length:0,oe=ht.get(j),Ze=g.state.lights;if(Zt===!0&&(nt===!0||C!==T)){let Sn=C===T&&j.id===v;Mt.setState(j,C,Sn)}let Ce=!1;j.version===oe.__version?(oe.needsLights&&oe.lightsStateVersion!==Ze.state.version||oe.outputColorSpace!==Xt||X.isBatchedMesh&&oe.batching===!1||!X.isBatchedMesh&&oe.batching===!0||X.isBatchedMesh&&oe.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&oe.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&oe.instancing===!1||!X.isInstancedMesh&&oe.instancing===!0||X.isSkinnedMesh&&oe.skinning===!1||!X.isSkinnedMesh&&oe.skinning===!0||X.isInstancedMesh&&oe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&oe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&oe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&oe.instancingMorph===!1&&X.morphTexture!==null||oe.envMap!==Ft||j.fog===!0&&oe.fog!==gt||oe.numClippingPlanes!==void 0&&(oe.numClippingPlanes!==Mt.numPlanes||oe.numIntersection!==Mt.numIntersection)||oe.vertexAlphas!==le||oe.vertexTangents!==fe||oe.morphTargets!==ne||oe.morphNormals!==Te||oe.morphColors!==ze||oe.toneMapping!==je||oe.morphTargetsCount!==Ve)&&(Ce=!0):(Ce=!0,oe.__version=j.version);let Un=oe.currentProgram;Ce===!0&&(Un=tl(j,H,X));let Sr=!1,Nn=!1,Do=!1,Je=Un.getUniforms(),Jn=oe.uniforms;if($.useProgram(Un.program)&&(Sr=!0,Nn=!0,Do=!0),j.id!==v&&(v=j.id,Nn=!0),Sr||T!==C){$.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Je.setValue(P,"projectionMatrix",C.projectionMatrix),Je.setValue(P,"viewMatrix",C.matrixWorldInverse);let In=Je.map.cameraPosition;In!==void 0&&In.setValue(P,Et.setFromMatrixPosition(C.matrixWorld)),W.logarithmicDepthBuffer&&Je.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Je.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),T!==C&&(T=C,Nn=!0,Do=!0)}if(X.isSkinnedMesh){Je.setOptional(P,X,"bindMatrix"),Je.setOptional(P,X,"bindMatrixInverse");let Sn=X.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Je.setValue(P,"boneTexture",Sn.boneTexture,Z))}X.isBatchedMesh&&(Je.setOptional(P,X,"batchingTexture"),Je.setValue(P,"batchingTexture",X._matricesTexture,Z),Je.setOptional(P,X,"batchingIdTexture"),Je.setValue(P,"batchingIdTexture",X._indirectTexture,Z),Je.setOptional(P,X,"batchingColorTexture"),X._colorsTexture!==null&&Je.setValue(P,"batchingColorTexture",X._colorsTexture,Z));let $n=K.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&mt.update(X,K,Un),(Nn||oe.receiveShadow!==X.receiveShadow)&&(oe.receiveShadow=X.receiveShadow,Je.setValue(P,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Jn.envMap.value=Ft,Jn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&H.environment!==null&&(Jn.envMapIntensity.value=H.environmentIntensity),Nn&&(Je.setValue(P,"toneMappingExposure",M.toneMappingExposure),oe.needsLights&&gm(Jn,Do),gt&&j.fog===!0&&st.refreshFogUniforms(Jn,gt),st.refreshMaterialUniforms(Jn,j,k,F,g.state.transmissionRenderTarget[C.id]),co.upload(P,Vf(oe),Jn,Z)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(co.upload(P,Vf(oe),Jn,Z),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Je.setValue(P,"center",X.center),Je.setValue(P,"modelViewMatrix",X.modelViewMatrix),Je.setValue(P,"normalMatrix",X.normalMatrix),Je.setValue(P,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Sn=j.uniformsGroups;for(let In=0,Ph=Sn.length;In<Ph;In++){let Bs=Sn[In];_e.update(Bs,Un),_e.bind(Bs,Un)}}return Un}function gm(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function xm(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,H,K){let j=ht.get(C);j.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ht.get(C.texture).__webglTexture=H,ht.get(C.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let K=ht.get(C);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0};let _m=P.createFramebuffer();this.setRenderTarget=function(C,H=0,K=0){w=C,A=H,b=K;let j=!0,X=null,gt=!1,Dt=!1;if(C){let Ft=ht.get(C);if(Ft.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(P.FRAMEBUFFER,null),j=!1;else if(Ft.__webglFramebuffer===void 0)Z.setupRenderTarget(C);else if(Ft.__hasExternalTextures)Z.rebindTextures(C,ht.get(C.texture).__webglTexture,ht.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ne=C.depthTexture;if(Ft.__boundDepthTexture!==ne){if(ne!==null&&ht.has(ne)&&(C.width!==ne.image.width||C.height!==ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(C)}}let le=C.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(Dt=!0);let fe=ht.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(fe[H])?X=fe[H][K]:X=fe[H],gt=!0):C.samples>0&&Z.useMultisampledRTT(C)===!1?X=ht.get(C).__webglMultisampledFramebuffer:Array.isArray(fe)?X=fe[K]:X=fe,R.copy(C.viewport),L.copy(C.scissor),D=C.scissorTest}else R.copy(ot).multiplyScalar(k).floor(),L.copy(ut).multiplyScalar(k).floor(),D=At;if(K!==0&&(X=_m),$.bindFramebuffer(P.FRAMEBUFFER,X)&&j&&$.drawBuffers(C,X),$.viewport(R),$.scissor(L),$.setScissorTest(D),gt){let Ft=ht.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ft.__webglTexture,K)}else if(Dt){let Ft=H;for(let le=0;le<C.textures.length;le++){let fe=ht.get(C.textures[le]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+le,fe.__webglTexture,K,Ft)}}else if(C!==null&&K!==0){let Ft=ht.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ft.__webglTexture,K)}v=-1},this.readRenderTargetPixels=function(C,H,K,j,X,gt,Dt,Xt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=ht.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ft=Ft[Dt]),Ft){$.bindFramebuffer(P.FRAMEBUFFER,Ft);try{let le=C.textures[Xt],fe=le.format,ne=le.type;if(!W.textureFormatReadable(fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!W.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-j&&K>=0&&K<=C.height-X&&(C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Xt),P.readPixels(H,K,j,X,$t.convert(fe),$t.convert(ne),gt))}finally{let le=w!==null?ht.get(w).__webglFramebuffer:null;$.bindFramebuffer(P.FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(C,H,K,j,X,gt,Dt,Xt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=ht.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ft=Ft[Dt]),Ft)if(H>=0&&H<=C.width-j&&K>=0&&K<=C.height-X){$.bindFramebuffer(P.FRAMEBUFFER,Ft);let le=C.textures[Xt],fe=le.format,ne=le.type;if(!W.textureFormatReadable(fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Te),P.bufferData(P.PIXEL_PACK_BUFFER,gt.byteLength,P.STREAM_READ),C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Xt),P.readPixels(H,K,j,X,$t.convert(fe),$t.convert(ne),0);let ze=w!==null?ht.get(w).__webglFramebuffer:null;$.bindFramebuffer(P.FRAMEBUFFER,ze);let je=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await a0(P,je,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Te),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,gt),P.deleteBuffer(Te),P.deleteSync(je),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,K=0){let j=Math.pow(2,-K),X=Math.floor(C.image.width*j),gt=Math.floor(C.image.height*j),Dt=H!==null?H.x:0,Xt=H!==null?H.y:0;Z.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,K,0,0,Dt,Xt,X,gt),$.unbindTexture()};let ym=P.createFramebuffer(),vm=P.createFramebuffer();this.copyTextureToTexture=function(C,H,K=null,j=null,X=0,gt=null){gt===null&&(X!==0?(Wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=X,X=0):gt=0);let Dt,Xt,Ft,le,fe,ne,Te,ze,je,We=C.isCompressedTexture?C.mipmaps[gt]:C.image;if(K!==null)Dt=K.max.x-K.min.x,Xt=K.max.y-K.min.y,Ft=K.isBox3?K.max.z-K.min.z:1,le=K.min.x,fe=K.min.y,ne=K.isBox3?K.min.z:0;else{let $n=Math.pow(2,-X);Dt=Math.floor(We.width*$n),Xt=Math.floor(We.height*$n),C.isDataArrayTexture?Ft=We.depth:C.isData3DTexture?Ft=Math.floor(We.depth*$n):Ft=1,le=0,fe=0,ne=0}j!==null?(Te=j.x,ze=j.y,je=j.z):(Te=0,ze=0,je=0);let Ve=$t.convert(H.format),oe=$t.convert(H.type),Ze;H.isData3DTexture?(Z.setTexture3D(H,0),Ze=P.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Z.setTexture2DArray(H,0),Ze=P.TEXTURE_2D_ARRAY):(Z.setTexture2D(H,0),Ze=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,H.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,H.unpackAlignment);let Ce=P.getParameter(P.UNPACK_ROW_LENGTH),Un=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Sr=P.getParameter(P.UNPACK_SKIP_PIXELS),Nn=P.getParameter(P.UNPACK_SKIP_ROWS),Do=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,We.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,We.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,le),P.pixelStorei(P.UNPACK_SKIP_ROWS,fe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ne);let Je=C.isDataArrayTexture||C.isData3DTexture,Jn=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let $n=ht.get(C),Sn=ht.get(H),In=ht.get($n.__renderTarget),Ph=ht.get(Sn.__renderTarget);$.bindFramebuffer(P.READ_FRAMEBUFFER,In.__webglFramebuffer),$.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ph.__webglFramebuffer);for(let Bs=0;Bs<Ft;Bs++)Je&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ht.get(C).__webglTexture,X,ne+Bs),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ht.get(H).__webglTexture,gt,je+Bs)),P.blitFramebuffer(le,fe,Dt,Xt,Te,ze,Dt,Xt,P.DEPTH_BUFFER_BIT,P.NEAREST);$.bindFramebuffer(P.READ_FRAMEBUFFER,null),$.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||ht.has(C)){let $n=ht.get(C),Sn=ht.get(H);$.bindFramebuffer(P.READ_FRAMEBUFFER,ym),$.bindFramebuffer(P.DRAW_FRAMEBUFFER,vm);for(let In=0;In<Ft;In++)Je?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$n.__webglTexture,X,ne+In):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,$n.__webglTexture,X),Jn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Sn.__webglTexture,gt,je+In):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Sn.__webglTexture,gt),X!==0?P.blitFramebuffer(le,fe,Dt,Xt,Te,ze,Dt,Xt,P.COLOR_BUFFER_BIT,P.NEAREST):Jn?P.copyTexSubImage3D(Ze,gt,Te,ze,je+In,le,fe,Dt,Xt):P.copyTexSubImage2D(Ze,gt,Te,ze,le,fe,Dt,Xt);$.bindFramebuffer(P.READ_FRAMEBUFFER,null),$.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Jn?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(Ze,gt,Te,ze,je,Dt,Xt,Ft,Ve,oe,We.data):H.isCompressedArrayTexture?P.compressedTexSubImage3D(Ze,gt,Te,ze,je,Dt,Xt,Ft,Ve,We.data):P.texSubImage3D(Ze,gt,Te,ze,je,Dt,Xt,Ft,Ve,oe,We):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,gt,Te,ze,Dt,Xt,Ve,oe,We.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,gt,Te,ze,We.width,We.height,Ve,We.data):P.texSubImage2D(P.TEXTURE_2D,gt,Te,ze,Dt,Xt,Ve,oe,We);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ce),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Un),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Sr),P.pixelStorei(P.UNPACK_SKIP_ROWS,Nn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Do),gt===0&&H.generateMipmaps&&P.generateMipmap(Ze),$.unbindTexture()},this.initRenderTarget=function(C){ht.get(C).__webglFramebuffer===void 0&&Z.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Z.setTextureCube(C,0):C.isData3DTexture?Z.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Z.setTexture2DArray(C,0):Z.setTexture2D(C,0),$.unbindTexture()},this.resetState=function(){A=0,b=0,w=null,$.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}};var Qc=6438.2322,or=[322054,322082,322110,322138,322166,322195,322225,322256,322288,322320,322352,322383,322412,322439,322465,322489,322511,322532,322551,322570,322587,322603,322618,322633,322647,322661,322675,322690,322705,322720,322736,322752,322767,322782,322797,322810,322824,322836,322847,322858,322869,322880,322890,322900,322911,322922,322934,322945,322957,322970,322982,322995,323007,323019,323031,323041,323051,323060,323068,323075,323081,323087,323091,323095,323098,323100,323102,323103,323103,323103,323103,323102,323101,323100,323099,323098,323098,323097,323097,323096,323096,323096,323097,323097,323098,323099,323099,323099,323098,323096,323093,323088,323083,323075,323066,323056,323044,323031,323017,323003,322987,322971,322955,322939,322922,322904,322886,322869,322852,322834,322818,322801,322783,322766,322748,322729,322709,322690,322670,322649,322629,322608,322587,322567,322547,322527,322508,322490,322472,322455,322438,322422,322407,322392,322377,322362,322347,322332,322318,322303,322289,322276,322263,322250,322239,322228,322217,322207,322197,322188,322179,322171,322163,322156,322151,322146,322143,322141,322139,322139,322139,322140,322141,322143,322146,322149,322152,322156,322161,322166,322172,322179,322187,322195,322203,322211,322220,322227,322234,322241,322248,322254,322261,322267,322274,322281,322287,322294,322299,322304,322308,322311,322313,322315,322317,322319,322321,322323,322324,322325,322324,322323,322321,322319,322318,322317,322316,322317,322318,322320,322322,322324,322326,322328,322329,322330,322331,322332,322333,322333,322334,322335,322337,322339,322341,322345,322349,322355,322361,322367,322375,322382,322390,322397,322404,322411,322417,322422,322427,322430,322432,322432,322432,322430,322427,322424,322422,322419,322418,322417,322417,322418,322418,322419,322420,322421,322420,322419,322417,322412,322407,322400,322391,322380,322368,322354,322339,322322,322305,322286,322267,322246,322226,322205,322184,322162,322141,322118,322095,322071,322046,322020,321992,321963,321933,321902,321870,321836,321802,321766,321729,321691,321653,321615,321577,321540,321504,321471,321440,321411,321385,321361,321338,321316,321295,321274,321254,321235,321216,321199,321183,321167,321153,321139,321127,321115,321104,321094,321084,321075,321066,321059,321052,321046,321041,321036,321031,321027,321023,321019,321016,321013,321011,321008,321005,321002,320999,320996,320994,320992,320992,320992,320993,320996,321e3,321005,321013,321021,321030,321039,321049,321059,321069,321080,321091,321104,321117,321132,321149,321167,321187,321208,321230,321252,321274,321294,321313,321330,321346,321360,321374,321386,321397,321406,321414,321420,321424,321427,321427,321426,321423,321419,321413,321405,321395,321384,321370,321354,321336,321316,321294,321270,321244,321216,321186,321154,321121,321085,321048,321008,320967,320923,320878,320831,320782,320731,320677,320621,320562,320500,320436,320369,320299,320226,320150,320071,319987,319900,319809,319714,319615,319513,319407,319298,319187,319073,318958,318841,318722,318603,318484,318363,318242,318120,317997,317873,317747,317620,317491,317362,317232,317102,316972,316841,316710,316579,316449,316318,316187,316057,315927,315798,315670,315543,315418,315294,315171,315050,314930,314812,314695,314580,314466,314353,314241,314130,314020,313910,313801,313692,313583,313474,313366,313258,313150,313042,312934,312827,312721,312615,312510,312406,312303,312202,312102,312004,311907,311812,311719,311626,311535,311445,311354,311264,311173,311082,310990,310898,310806,310715,310624,310533,310444,310356,310269,310184,310100,310018,309937,309857,309778,309699,309621,309543,309464,309385,309304,309221,309137,309052,308966,308879,308792,308705,308618,308532,308446,308361,308276,308192,308109,308028,307949,307871,307796,307723,307654,307588,307525,307467,307412,307362,307316,307273,307234,307199,307167,307138,307114,307093,307076,307063,307053,307046,307040,307036,307033,307031,307029,307028,307028,307027,307026,307024,307022,307018,307013,307008,307001,306993,306983,306971,306957,306942,306924,306906,306887,306868,306849,306831,306813,306795,306779,306764,306750,306738,306727,306719,306713,306709,306707,306706,306707,306709,306712,306716,306720,306725,306730,306735,306740,306745,306750,306754,306759,306762,306766,306769,306772,306775,306777,306778,306779,306780,306781,306782,306783,306784,306786,306787,306789,306792,306795,306798,306803,306808,306815,306822,306831,306842,306853,306866,306880,306895,306911,306929,306947,306966,306985,307005,307024,307043,307062,307081,307099,307118,307137,307156,307176,307198,307220,307243,307267,307292,307317,307343,307369,307395,307422,307449,307477,307506,307535,307565,307596,307627,307658,307690,307721,307753,307785,307817,307850,307883,307915,307948,307981,308014,308046,308078,308109,308139,308169,308198,308227,308256,308284,308312,308340,308367,308394,308420,308445,308469,308494,308518,308541,308564,308587,308609,308632,308654,308675,308697,308719,308741,308763,308786,308810,308834,308858,308884,308909,308935,308961,308987,309012,309037,309061,309083,309103,309122,309140,309155,309170,309183,309195,309206,309216,309225,309233,309239,309244,309247,309249,309251,309251,309251,309250,309248,309245,309240,309235,309228,309221,309212,309202,309191,309179,309166,309153,309139,309125,309110,309095,309081,309066,309051,309036,309020,309004,308987,308970,308954,308937,308921,308905,308890,308876,308863,308850,308838,308826,308814,308802,308790,308778,308765,308751,308737,308722,308706,308690,308672,308654,308634,308613,308591,308568,308545,308524,308505,308490,308478,308468,308461,308453,308446,308437,308426,308413,308400,308385,308370,308355,308339,308324,308308,308292,308276,308260,308244,308228,308213,308197,308180,308164,308147,308129,308111,308092,308073,308054,308034,308015,307996,307977,307958,307940,307924,307908,307893,307879,307866,307853,307841,307829,307817,307805,307793,307780,307768,307754,307741,307726,307712,307698,307684,307670,307657,307644,307631,307617,307603,307589,307573,307556,307539,307521,307503,307485,307466,307448,307431,307413,307395,307377,307359,307340,307321,307300,307280,307259,307239,307218,307199,307179,307161,307144,307127,307112,307098,307084,307070,307057,307043,307029,307015,307001,306986,306970,306955,306939,306923,306907,306891,306875,306859,306842,306826,306810,306793,306776,306759,306741,306723,306705,306687,306669,306651,306634,306617,306600,306583,306568,306553,306538,306524,306510,306496,306482,306468,306454,306439,306424,306409,306394,306380,306365,306350,306336,306322,306308,306293,306280,306266,306253,306241,306229,306218,306207,306196,306184,306173,306161,306148,306134,306119,306102,306084,306064,306044,306023,306003,305982,305962,305942,305921,305901,305880,305857,305834,305810,305785,305760,305734,305707,305681,305655,305628,305602,305576,305550,305524,305498,305472,305446,305421,305395,305369,305342,305316,305290,305264,305239,305214,305189,305165,305141,305117,305093,305069,305045,305021,304997,304973,304950,304927,304905,304883,304861,304839,304815,304791,304765,304738,304709,304678,304646,304613,304579,304545,304510,304476,304441,304406,304372,304337,304301,304265,304229,304193,304155,304117,304078,304039,303998,303955,303912,303866,303819,303770,303720,303668,303615,303561,303505,303448,303391,303332,303272,303212,303151,303089,303026,302963,302898,302833,302766,302698,302629,302559,302489,302419,302348,302277,302207,302136,302064,301992,301918,301843,301766,301687,301606,301524,301440,301355,301268,301181,301092,301002,300910,300818,300724,300628,300532,300434,300335,300235,300134,300032,299931,299829,299727,299625,299523,299421,299319,299216,299112,299008,298903,298798,298692,298586,298481,298375,298270,298166,298062,297959,297856,297754,297653,297552,297452,297352,297253,297154,297057,296961,296867,296774,296683,296594,296507,296421,296338,296257,296178,296101,296027,295955,295886,295821,295759,295702,295649,295602,295558,295519,295485,295454,295427,295403,295380,295360,295340,295320,295299,295278,295255,295232,295208,295183,295157,295130,295103,295075,295047,295021,294996,294974,294955,294938,294924,294912,294901,294892,294885,294879,294874,294871,294870,294871,294874,294879,294886,294896,294908,294922,294938,294957,294977,295e3,295024,295050,295077,295106,295136,295169,295204,295242,295283,295327,295376,295427,295482,295541,295603,295669,295739,295811,295887,295967,296050,296136,296226,296321,296419,296521,296627,296737,296851,296969,297091,297216,297346,297479,297617,297759,297906,298057,298213,298373,298538,298708,298882,299060,299242,299427,299614,299804,299996,300189,300385,300581,300779,300978,301178,301379,301581,301784,301988,302193,302399,302605,302812,303018,303225,303431,303636,303840,304043,304244,304444,304642,304839,305033,305224,305413,305599,305781,305958,306131,306298,306459,306612,306757,306895,307024,307146,307260,307368,307471,307569,307662,307752,307837,307918,307995,308066,308132,308193,308248,308298,308344,308384,308421,308454,308483,308509,308532,308553,308570,308584,308595,308603,308609,308611,308611,308608,308602,308592,308579,308561,308540,308515,308486,308454,308418,308379,308337,308293,308245,308195,308142,308088,308032,307975,307917,307860,307803,307748,307694,307641,307589,307539,307490,307441,307394,307348,307303,307260,307218,307178,307139,307102,307066,307031,306997,306963,306930,306898,306867,306837,306808,306780,306754,306729,306705,306681,306659,306636,306614,306591,306568,306544,306521,306497,306473,306448,306424,306399,306374,306349,306324,306298,306272,306244,306216,306186,306154,306121,306087,306052,306016,305980,305942,305904,305865,305826,305785,305743,305700,305656,305611,305565,305519,305472,305424,305377,305329,305281,305233,305183,305133,305082,305030,304977,304925,304872,304821,304770,304721,304672,304625,304579,304533,304488,304443,304399,304354,304309,304264,304218,304172,304126,304080,304035,303989,303944,303898,303852,303806,303758,303709,303658,303605,303548,303489,303426,303361,303293,303222,303150,303077,303004,302930,302856,302784,302712,302642,302572,302504,302438,302372,302308,302245,302182,302120,302059,301998,301937,301876,301815,301754,301692,301630,301568,301505,301441,301377,301312,301246,301180,301114,301047,300979,300910,300841,300770,300699,300627,300554,300480,300406,300331,300256,300180,300105,300030,299954,299879,299803,299727,299651,299574,299498,299421,299344,299267,299190,299113,299036,298960,298884,298807,298731,298655,298578,298502,298424,298346,298268,298189,298109,298029,297949,297868,297787,297706,297625,297544,297462,297380,297299,297217,297135,297052,296969,296886,296802,296717,296632,296546,296460,296374,296286,296198,296110,296021,295932,295842,295753,295663,295574,295484,295394,295304,295214,295123,295031,294939,294847,294754,294660,294566,294471,294376,294279,294182,294084,293985,293884,293782,293678,293573,293468,293362,293256,293150,293044,292938,292832,292725,292619,292512,292406,292301,292196,292091,291987,291884,291781,291678,291577,291476,291375,291276,291177,291080,290983,290888,290794,290701,290611,290522,290437,290353,290272,290194,290119,290046,289976,289908,289841,289777,289714,289653,289594,289536,289481,289428,289377,289328,289281,289236,289192,289150,289108,289066,289026,288985,288945,288905,288866,288828,288791,288755,288722,288692,288664,288640,288618,288600,288584,288570,288557,288546,288536,288526,288517,288507,288497,288486,288475,288463,288449,288434,288418,288402,288385,288368,288351,288336,288321,288307,288294,288281,288269,288257,288246,288236,288227,288218,288211,288205,288200,288195,288192,288190,288190,288190,288193,288197,288204,288212,288223,288235,288248,288263,288278,288293,288308,288322,288337,288350,288364,288378,288391,288404,288416,288429,288441,288453,288466,288478,288490,288501,288513,288523,288534,288544,288554,288564,288575,288585,288596,288608,288619,288630,288642,288653,288665,288677,288688,288699,288709,288717,288724,288730,288736,288744,288755,288768,288785,288802,288819,288835,288849,288860,288869,288877,288882,288886,288887,288887,288884,288880,288873,288865,288855,288844,288832,288818,288805,288791,288777,288762,288749,288735,288722,288710,288699,288690,288683,288677,288673,288671,288670,288671,288673,288677,288681,288685,288690,288694,288698,288701,288703,288704,288704,288704,288703,288703,288702,288702,288703,288704,288705,288708,288710,288713,288717,288721,288726,288729,288732,288732,288730,288726,288720,288712,288701,288689,288673,288656,288635,288611,288585,288555,288523,288488,288451,288414,288376,288337,288299,288261,288223,288185,288146,288106,288065,288023,287979,287933,287886,287837,287786,287734,287681,287627,287571,287514,287454,287392,287327,287258,287187,287113,287037,286958,286876,286793,286707,286619,286529,286438,286344,286250,286153,286055,285956,285855,285753,285650,285546,285442,285338,285235,285133,285032,284931,284831,284730,284629,284528,284426,284324,284220,284116,284011,283904,283796,283687,283577,283466,283354,283240,283125,283009,282892,282774,282654,282534,282413,282292,282171,282051,281933,281817,281703,281591,281482,281375,281270,281168,281068,280971,280876,280782,280691,280602,280514,280427,280343,280261,280182,280105,280032,279960,279891,279824,279758,279692,279627,279561,279495,279427,279358,279288,279216,279145,279072,278999,278925,278851,278778,278705,278633,278563,278494,278428,278364,278303,278246,278192,278143,278099,278059,278024,277993,277965,277940,277917,277895,277875,277856,277838,277822,277806,277791,277777,277763,277748,277733,277718,277701,277685,277668,277651,277633,277615,277596,277577,277558,277538,277517,277497,277475,277454,277432,277409,277385,277360,277334,277307,277279,277250,277220,277190,277159,277128,277096,277064,277031,276997,276962,276925,276887,276848,276808,276767,276726,276684,276643,276601,276560,276519,276479,276439,276400,276361,276322,276284,276245,276206,276168,276129,276089,276050,276010,275971,275932,275893,275854,275816,275779,275741,275704,275667,275629,275590,275550,275510,275468,275427,275385,275342,275298,275253,275207,275160,275113,275065,275016,274968,274920,274872,274823,274775,274726,274677,274628,274578,274529,274479,274430,274381,274333,274283,274234,274184,274132,274080,274027,273972,273917,273860,273802,273744,273686,273628,273571,273515,273459,273405,273352,273300,273248,273197,273145,273094,273043,272991,272938,272885,272831,272776,272720,272663,272604,272543,272482,272420,272357,272294,272232,272169,272107,272045,271984,271923,271863,271804,271746,271691,271637,271585,271535,271488,271444,271403,271365,271331,271299,271269,271242,271217,271193,271170,271148,271127,271108,271090,271073,271058,271043,271030,271017,271005,270993,270982,270971,270961,270952,270943,270935,270927,270920,270914,270909,270904,270899,270894,270889,270882,270874,270865,270854,270843,270830,270815,270800,270784,270768,270751,270735,270719,270704,270690,270677,270664,270652,270642,270632,270623,270615,270606,270597,270588,270578,270569,270561,270553,270546,270539,270533,270528,270522,270517,270511,270504,270496,270487,270476,270465,270452,270438,270423,270407,270390,270372,270354,270334,270315,270295,270275,270256,270237,270219,270203,270188,270174,270162,270152,270143,270135,270129,270123,270118,270114,270111,270108,270106,270105,270104,270104,270104,270105,270106,270108,270109,270111,270112,270113,270115,270116,270117,270117,270118,270119,270119,270119,270120,270120,270121,270121,270122,270123,270124,270124,270125,270125,270126,270127,270129,270132,270135,270140,270146,270152,270159,270167,270174,270180,270186,270191,270194,270196,270197,270197,270196,270194,270191,270188,270184,270179,270175,270169,270164,270159,270154,270149,270145,270140,270136,270132,270128,270124,270120,270116,270112,270108,270103,270099,270094,270088,270082,270074,270066,270057,270047,270036,270025,270012,269999,269986,269971,269957,269942,269927,269912,269898,269883,269869,269856,269843,269830,269818,269805,269792,269780,269767,269755,269744,269734,269724,269716,269708,269702,269696,269691,269687,269682,269678,269674,269670,269667,269665,269664,269665,269667,269671,269676,269681,269687,269693,269699,269706,269714,269721,269729,269737,269744,269752,269759,269767,269774,269781,269788,269796,269804,269812,269820,269829,269838,269847,269856,269864,269871,269877,269883,269887,269891,269894,269896,269897,269898,269899,269899,269898,269898,269898,269897,269897,269897,269897,269897,269896,269896,269895,269894,269894,269893,269892,269891,269890,269888,269887,269885,269883,269881,269878,269875,269871,269867,269863,269858,269852,269847,269841,269836,269831,269827,269823,269819,269815,269812,269809,269807,269805,269803,269802,269802,269802,269802,269803,269804,269806,269809,269812,269818,269825,269833,269843,269854,269867,269880,269895,269909,269924,269939,269954,269969,269984,269998,270011,270024,270037,270049,270061,270072,270083,270093,270103,270112,270121,270129,270137,270144,270151,270158,270164,270171,270178,270186,270195,270205,270216,270228,270241,270254,270268,270282,270296,270311,270326,270342,270358,270373,270389,270403,270417,270429,270440,270450,270459,270467,270475,270483,270491,270498,270505,270511,270517,270522,270526,270530,270533,270536,270538,270541,270543,270546,270549,270553,270558,270565,270573,270583,270594,270607,270622,270637,270653,270670,270688,270706,270725,270744,270764,270783,270802,270820,270837,270852,270867,270881,270894,270906,270918,270929,270940,270951,270962,270972,270982,270992,271002,271012,271022,271032,271042,271053,271064,271075,271087,271100,271114,271128,271144,271160,271176,271193,271211,271228,271246,271263,271281,271298,271315,271332,271350,271368,271386,271405,271424,271445,271466,271488,271512,271537,271563,271591,271619,271649,271680,271713,271746,271781,271817,271853,271891,271929,271968,272008,272050,272094,272140,272188,272238,272291,272345,272402,272462,272524,272588,272655,272724,272794,272866,272938,273010,273083,273155,273228,273301,273373,273446,273519,273591,273665,273738,273813,273889,273966,274046,274127,274209,274293,274378,274464,274552,274640,274728,274817,274907,274996,275085,275175,275265,275355,275445,275536,275627,275718,275810,275902,275994,276087,276181,276274,276368,276460,276552,276643,276732,276820,276907,276992,277076,277159,277241,277322,277402,277481,277559,277637,277714,277792,277871,277950,278031,278113,278196,278281,278366,278453,278540,278629,278719,278810,278901,278993,279086,279180,279274,279369,279465,279561,279657,279754,279850,279947,280044,280140,280236,280332,280427,280522,280617,280713,280808,280905,281003,281101,281201,281303,281405,281507,281610,281714,281818,281924,282031,282139,282250,282364,282479,282596,282714,282832,282951,283070,283189,283308,283428,283548,283670,283793,283918,284045,284174,284304,284437,284571,284705,284840,284974,285107,285239,285370,285500,285629,285758,285888,286018,286149,286281,286416,286552,286690,286829,286969,287109,287249,287388,287527,287665,287802,287937,288070,288201,288328,288453,288575,288693,288807,288918,289026,289130,289231,289330,289426,289519,289611,289701,289790,289878,289965,290052,290138,290225,290311,290396,290482,290569,290655,290741,290827,290913,290999,291085,291172,291258,291345,291431,291516,291600,291684,291766,291847,291927,292006,292083,292159,292233,292304,292373,292439,292503,292564,292622,292678,292731,292783,292832,292879,292924,292969,293012,293054,293096,293137,293178,293218,293258,293297,293335,293371,293408,293443,293476,293509,293540,293568,293595,293618,293639,293657,293672,293686,293697,293708,293717,293724,293731,293735,293739,293741,293742,293741,293739,293736,293733,293729,293725,293722,293719,293717,293716,293716,293717,293718,293719,293721,293724,293729,293735,293742,293750,293758,293766,293774,293781,293788,293795,293802,293808,293814,293819,293823,293826,293829,293832,293835,293839,293843,293848,293853,293859,293865,293871,293877,293883,293888,293893,293898,293902,293905,293908,293911,293913,293914,293915,293916,293916,293914,293912,293909,293904,293898,293891,293882,293871,293859,293846,293831,293816,293800,293784,293769,293754,293740,293727,293713,293700,293687,293673,293660,293647,293635,293623,293612,293602,293594,293586,293579,293573,293568,293564,293560,293557,293555,293554,293553,293553,293553,293553,293552,293551,293549,293547,293545,293544,293544,293545,293547,293552,293558,293566,293577,293590,293606,293623,293643,293663,293685,293707,293731,293755,293782,293809,293839,293870,293903,293939,293976,294014,294054,294095,294138,294182,294228,294274,294322,294370,294419,294467,294515,294563,294610,294656,294701,294746,294789,294831,294873,294913,294952,294992,295030,295069,295108,295147,295186,295224,295262,295299,295335,295371,295407,295442,295479,295515,295554,295594,295635,295678,295723,295768,295814,295860,295905,295948,295991,296032,296072,296110,296147,296184,296219,296255,296290,296325,296360,296396,296432,296468,296506,296544,296583,296624,296666,296709,296754,296800,296847,296896,296946,296998,297051,297106,297163,297223,297285,297349,297417,297488,297562,297640,297723,297810,297902,297999,298101,298208,298321,298438,298561,298690,298824,298964,299109,299261,299418,299582,299752,299928,300111,300298,300491,300690,300893,301100,301312,301528,301748,301972,302200,302431,302665,302902,303141,303382,303625,303869,304113,304359,304605,304851,305097,305342,305585,305828,306068,306307,306543,306777,307008,307236,307462,307684,307905,308123,308339,308553,308765,308975,309182,309387,309590,309790,309986,310180,310370,310558,310743,310924,311103,311279,311451,311620,311786,311949,312109,312266,312419,312569,312715,312857,312996,313131,313263,313392,313518,313642,313763,313882,313998,314112,314224,314334,314441,314545,314647,314746,314843,314938,315030,315120,315209,315295,315379,315461,315541,315619,315695,315771,315845,315918,315991,316064,316136,316208,316280,316351,316423,316495,316566,316638,316711,316783,316857,316930,317004,317079,317153,317227,317301,317373,317445,317516,317587,317657,317726,317796,317865,317934,318004,318074,318144,318215,318286,318356,318427,318498,318567,318636,318704,318771,318836,318901,318965,319029,319091,319153,319214,319274,319333,319392,319449,319506,319563,319619,319675,319731,319786,319840,319892,319944,319994,320044,320092,320139,320186,320232,320278,320323,320370,320417,320465,320514,320565,320616,320669,320723,320778,320834,320890,320946,321001,321056,321110,321163,321215,321266,321317,321368,321419,321469,321518,321566,321613,321659,321704,321747,321788,321828,321865,321901,321934,321966,321996,322025];function W0(i,t){let e=s=>i[s-1].s,n=[[0,0],[e(1),660],[e(3),1107],[e(5),2300],[e(6)-200,2391],[e(6),2591],[e(7),2839],[e(8),3248],[e(11),4262],[e(12),5098],[e(14),5743],[t-520,Qc-520],[t,Qc]];return s=>{let r=1;for(;s>n[r][0];)r++;let[o,a]=n[r-1],[l,c]=n[r],h=(s-o)/(l-o),u=h*h*(3-2*h);return s+(a-o)*(1-u)+(c-l)*u}}function X0(i,t,e){let n=or.length,s=Math.min(...or);i.forEach((r,o)=>{let l=t(o*e/i.length)*n/Qc,c=Math.floor(l),h=l-c,u=or[(c+n-1)%n],f=or[c],d=or[(c+1)%n],p=or[(c+2)%n],x=(u*(1-h)**3+f*(4-6*h*h+3*h**3)+d*(1+3*h+3*h*h-3*h**3)+p*h**3)/6;r.y=(x-s)/1e3})}var Ae=4048*1.609344,un=i=>(i%Ae+Ae)%Ae,ie=(i,t,e)=>Math.max(t,Math.min(i,e)),ni=(i,t,e)=>i+(t-i)*e,__=[[630,944],[320,944],[112,944],[78,936],[52,913],[39,878],[18,723],[11,650],[11,578],[17,552],[36,535],[65,531],[300,565],[386,584],[477,618],[758,717],[910,760],[957,764],[977,757],[985,740],[977,543],[974,525],[960,507],[941,503],[810,504],[778,498],[753,482],[567,246],[550,234],[534,235],[518,245],[455,298],[420,316],[379,323],[341,314],[305,292],[282,258],[274,212],[282,170],[307,133],[348,108],[409,93],[614,55],[665,50],[693,55],[726,74],[913,243],[965,283],[1087,353],[1167,381],[1249,405],[1270,416],[1280,439],[1274,466],[1235,562],[1176,628],[1162,663],[1162,707],[1193,813],[1198,878],[1190,915],[1163,940],[1126,947],[883,946]],tf=new vi(__.map(([i,t])=>new U(i-630,0,t-944)),!0);tf.arcLengthDivisions=12e3;var fo=Ae/tf.getLength(),As=6500,th=Array.from({length:As},(i,t)=>tf.getPointAt(t/As).multiplyScalar(fo)),Ua=i=>th[(i+As)%As],wi=[[55,915,"Turn One"],[15,710,"Turn Two"],[25,542,"Turn Three"],[394,585,"Moraine Sweep"],[978,756,"Turn Five"],[965,511,"Turn Six"],[764,490,"Hurry Downs"],[548,233,"Turn Eight"],[434,311,"Carousel"],[302,136,"Carousel Exit"],[691,55,"The Kink"],[1275,422,"Canada Corner"],[1161,686,"Bill Mitchell Bend"],[1185,924,"Turn Fourteen"]].map(([i,t,e],n)=>{let s=new U(i-630,0,t-944).multiplyScalar(fo);return{s:th.reduce((o,a,l)=>a.distanceToSquared(s)<Ua(o).distanceToSquared(s)?l:o,0)*Ae/As,name:e,n:n+1}}),Y0=W0(wi,Ae);X0(th,Y0,Ae);var Qu=[[0,9.4],[130,9.55],[420,9.55],[515,8.9],[590,8.9],[655,9.3],[720,9],[830,8.9],[1040,9.05],[1107,9.45],[1160,9.4],[1220,8.95],[1350,8.85],[1610,9],[1870,8.8],[2050,8.8],[2130,9],[2240,8.9],[2300,9.35],[2350,9.05],[2470,8.85],[2540,9],[2591,9.4],[2660,9],[2760,8.9],[2839,9.2],[2920,8.9],[3060,8.8],[3170,9],[3248,9.3],[3320,8.9],[3410,9.1],[3580,8.9],[3700,9.05],[3860,9.1],[4040,8.95],[4170,8.95],[4250,9.2],[4350,9.1],[4430,8.85],[4590,8.95],[4670,8.85],[4800,8.95],[4950,8.8],[5050,9.1],[5098,9.35],[5170,9.2],[5250,9],[5400,8.9],[5550,9],[5660,9.15],[5743,9.35],[5830,8.95],[6060,8.85],[6190,9.25],[6300,9.25],[6439,9.4]];function ar(i){let t=Y0(un(i)),e=Qu.findIndex(l=>l[0]>t),[n,s]=Qu[e-1],[r,o]=Qu[e],a=(t-n)/(r-n);return ni(s,o,a*a*(3-2*a))/2}var ii=i=>ar(i)+.12,lr=2.3,q0=th.map((i,t)=>{let e=Ua(t+3).clone().sub(Ua(t-3)).normalize(),n=new U(-e.z,0,e.x).normalize(),s=Ua(t+12).clone().add(Ua(t-12)).addScaledVector(i,-2).dot(n)/(12*Ae/As)**2;return{p:i,dir:e,right:n,k:s}});function de(i,t=0){let e=un(i)*As/Ae,n=Math.floor(e),s=e-n,r=q0[n],o=q0[(n+1)%As],a=r.right.clone().lerp(o.right,s).normalize();return{p:r.p.clone().lerp(o.p,s).addScaledVector(a,t),dir:r.dir.clone().lerp(o.dir,s).normalize(),right:a,k:ni(r.k,o.k,s)}}function Z0(i){return wi.find(t=>t.s>un(i)-27)||wi[0]}function Na(i){let{x:t,z:e}=de(i).p;return[+(t/fo+630).toFixed(1),+(e/fo+944).toFixed(1)]}var J0=i=>[i.x/fo+630,i.z/fo+944];function eh(i,t,e,n,s,r){let o=ie((i.v-5)/10,0,1),a=n?.48:e?.66:1,l=ie((Math.abs(t)-a)/(1.04-a),0,1),c=Math.max(0,-Math.sign(i.slip)*i.steer),h=Math.sign(t)*l*o*s*(n?.33:.24),u=(h*i.slip>=0&&Math.abs(h)>Math.abs(i.slip)?5:3.3)+c*10;i.slip+=(h-i.slip)*(1-Math.exp(-u*r)),i.skid=o*ie(Math.max((Math.abs(i.slip)-.035)*6,n?.24+.65*l:0),0,1)}var as=[[64,-63],[64,34],[57,39],[30,39],[30,65],[-70,121],[-74,48],[-77,49],[-77,119],[-91,141],[-128,141],[-135,130],[-135,78],[-113,73],[-113,54],[-230,54],[-230,37],[-222,37],[-222,-46],[-230,-46],[-230,-65],[-78,-65]],Fa=[[-158,35,114,5],[-181,-49,70,4],[-73,80,4,66],[42,17,10,25],[30,24,6,6],[-64,13,7,3]],ef=[[21,8,0,2634564],[-18,8,2,15000542],[11,34,4,7876648],[-31,52,1,3424593],[-102.5,-24.75,3,12174027],[-180.5,-1.25,5,2573147]],nf=[];for(let i of[-10,-46])for(let t of[34,70])(i!==-10||t<65)&&nf.push([i,t]);for(let i of[-106,-151,-198])for(let t of[-37,14])nf.push([i,t]);var ls=[...nf.map(([i,t])=>({kind:"lot",x:i,z:t,height:11,radius:.33})),...[-1,1].flatMap(i=>[{kind:"globe",x:i*5.6,z:5,height:6.13,radius:.19},...[9,13,17,21,25,29].map(t=>({kind:"sign",x:i*t,z:3.7,height:3.1,radius:.055}))])],cr=[{x:0,z:.65,nx:0,nz:1,panels:4},{x:-72.3,z:-17,nx:-1,nz:0,panels:10},{x:45.8,z:-17,nx:1,nz:0,panels:10}],sf=[[-11,-38,114,28],[-61,-39,23,30],[-61,-5,23,10],[-31.25,-7,36.5,6],[29.5,-7,33,6],...[-1,1].flatMap(i=>[[i*9,-4.25,8,.5],[i*3.82,-2,2.36,5]])],y_=[...sf,[0,-22,16,4],...cr.slice(1).flatMap(({x:i})=>[[i,-10.2,.4,.4],[i,-23.8,.4,.4]]),[24,-3,20,4],[-24,-3,20,4],...[-1,1].flatMap(i=>[[i*24,-.25,13,.8],[i*4,1.6,1.1,1.1]]),...ef.map(([i,t])=>[i,t,1.95,5,t>20?-.31:0])],v_=as.map(([i,t],e)=>{let[n,s]=as[(e+1)%as.length];return[i,t,n-i,s-t]});function $0(i,t,e){for(let[n,s,r,o,a=0]of y_){let l=Math.cos(a),c=Math.sin(a),h=Math.max(0,Math.abs((i-n)*l-(t-s)*c)-r/2),u=Math.max(0,Math.abs((t-s)*l+(i-n)*c)-o/2);if(h*h+u*u<e*e)return!0}return!1}function K0(i,t,e){for(let n=.5;n<=e;n+=.2)if($0(i.x-t.x*n,i.z-t.z*n,.38))return Math.max(.45,n-.25);return e}function ih(i,t){let e=!1,n=1/0;for(let[s,r,o,a]of v_){let l=ie(((i-s)*o+(t-r)*a)/(o*o+a*a),0,1);n=Math.min(n,(i-s-o*l)**2+(t-r-a*l)**2),r>t!=r+a>t&&i<s+o*(t-r)/a&&(e=!e)}return Math.sqrt(n)*(e?-1:1)}function rf(i,t){if(t>=-24&&t<=-10&&i>=-72.5&&i<=46||t>=-10&&t<=-4&&Math.abs(i)<13||Math.abs(i)<2.65&&t>=-4&&t<=1)return .13;let e=ih(i,t),n=.15*ie(1-Math.abs(e)/.49,0,1)-.075*ie(e/.49,0,1);for(let[s,r,o,a]of M_){let l=Math.min(o/2-Math.abs(s-i),a/2-Math.abs(r-t));n=Math.max(n,.17*ie(.5+l/.64,0,1))}return n}var M_=[...Fa,[0,3,16,6],[-21,1.7,26,5],[21,1.7,26,5]];function sh({x:i,z:t,yaw:e},n){let s=Math.sin(e),r=-Math.cos(e),o=n.base,a=n.width*.84,l=(x,m)=>rf(i+(x*s*o-m*r*a)/2,t+(x*r*o+m*s*a)/2),c=l(1,-1),h=l(1,1),u=l(-1,-1),f=l(-1,1),d=new U(s,(c+h-u-f)/(2*o),r).normalize(),p=new U(-r,(h+f-c-u)/(2*a),s);return p.addScaledVector(d,-d.dot(p)).normalize(),{p:new U(i,(c+h+u+f)/4,t),dir:d,right:p,k:0}}function b_(i,t,e,n,s,r,o){let a=(e.length-e.width)/2;for(let l=0;l<ls.length;l++){if(i[l])continue;let{x:c,z:h,radius:u,height:f,kind:d}=ls[l],p=ie((c-n)*r+(h-s)*o,-a,a),x=c-n-p*r,m=h-s-p*o;if(Math.hypot(x,m)>u+e.width/2)continue;let y=Math.atan2(x,m);i[l]={angle:y,tilt:0,omega:Math.min(7,(6+t.v*1.4)/f)},t.v*=d==="sign"?.94:d==="globe"?.8:.65,t.cooldown=1}}function S_(i,t){for(let e=0;e<i.length;e++){let n=i[e];!n||n.omega===0||(n.omega+=t*14.715*Math.sin(n.tilt)/ls[e].height,n.tilt+=t*n.omega,n.tilt>=Math.PI/2&&(n.tilt=Math.PI/2,n.omega=n.omega>.7?-n.omega*.13:0))}}var nh=class{free=!0;fallen=ls.map(()=>null);doors=cr.map(()=>({age:null,direction:1}));brokenCount=0;bots=[];player={x:0,z:41,yaw:0,slip:0,skid:0,v:0,steer:0,cooldown:0,reverse:!1};constructor(t){this.spec=t}update(t,{gas:e,brake:n,steer:s}){let r=this.player,o=this.spec;S_(this.fallen,t);for(let _ of this.doors)_.age!==null&&(_.age=Math.min(2,_.age+t));r.cooldown=Math.max(0,r.cooldown-t),r.steer+=(s-r.steer)*(1-Math.exp(-t*8)),r.v||(r.reverse=n&&!e),r.braking=r.reverse?e:n;let a=r.reverse?n:e,l=r.braking?-12*o.braking:a?r.reverse?3:o.power:-1.1-.03*r.v;r.v=ie(r.v+t*l,0,r.reverse?7:o.top);let c=r.yaw-r.slip,h=r.reverse?0:r.steer*Math.min(1,r.v*r.v*.59/(o.base*11*o.grip));eh(r,h,a,r.braking,.8,t),r.v*=1-t*Math.abs(r.slip)*.35;let u=t*r.v*(r.reverse?-1:1),f=c+u*r.steer*Math.min(.59/o.base,11*o.grip/Math.max(1,r.v*r.v)),d=f+r.slip,p=Math.sin(d),x=-Math.cos(d),m=r.x+Math.sin(f)*u,g=r.z-Math.cos(f)*u;if(ih(m,g)>8){r.v=0;return}let y=-1;for(let _=-2;_<=2;_++){let M=_*(o.length-o.width)/4,S=m+M*p,A=g+M*x;for(let b=0;b<cr.length;b++){if(this.doors[b].age!==null)continue;let{x:w,z:v,nx:T,nz:R,panels:L}=cr[b],D=(S-w)*T+(A-v)*R,N=(S-w)*R-(A-v)*T;Math.abs(N)<L*.66&&Math.abs(D)<o.width/2&&(y=b)}if($0(S,A,o.width/2)){r.v>2&&(r.cooldown=1),r.v=0;return}}if(u&&b_(this.fallen,r,o,m,g,p,x),y!==-1){let _=cr[y],M=(r.x-_.x)*_.nx+(r.z-_.z)*_.nz;this.doors[y]={age:0,direction:M>0?-1:1},this.brokenCount++,r.v=Math.min(7,r.v*.72)}Object.assign(r,{x:m,z:g,yaw:d})}};var j0={type:"Open-wheel",length:5.3,width:2.06,height:1.33,base:3.33,radius:.37,top:93,power:16,grip:1,braking:1},dn={...j0,id:"formula",name:"McLaren MCL40",team:"McLaren",driver:"Oscar Piastri",number:"81",paint:"Papaya",color:16740608},rh={...j0,id:"redbull",name:"Red Bull RB22",team:"Red Bull Racing",driver:"Max Verstappen",number:"3",paint:"Racing blue",color:1193643},oh=[dn,rh,{id:"passat",name:"Volkswagen Passat",year:2013,paint:"Black",color:1382432,type:"Sedan",length:4.87,width:1.83,height:1.49,base:2.8,radius:.33,top:59,power:5.8,grip:.87,braking:.85},{id:"atlas",name:"Volkswagen Atlas",year:2018,paint:"White",color:15987953,type:"SUV",length:5.04,width:1.99,height:1.77,base:2.98,radius:.38,top:53,power:5.3,grip:.73,braking:.74},{id:"odyssey",name:"Honda Odyssey",year:2009,paint:"Light blue",color:8896229,type:"Minivan",length:5.13,width:1.96,height:1.75,base:3,radius:.35,top:51,power:5,grip:.71,braking:.72},{id:"element",name:"Honda Element",year:2003,paint:"Gray",color:9541275,type:"SUV",length:4.3,width:1.82,height:1.79,base:2.58,radius:.35,top:48,power:4.6,grip:.75,braking:.76},{id:"camry",name:"Toyota Camry",year:1999,paint:"Gray",color:8554643,type:"Sedan",length:4.79,width:1.78,height:1.41,base:2.67,radius:.31,top:55,power:5.1,grip:.82,braking:.8},{id:"tempo",name:"Ford Tempo",year:1992,paint:"White",color:16184812,type:"2-door coupe",length:4.49,width:1.73,height:1.34,base:2.54,radius:.3,top:49,power:4.6,grip:.81,braking:.76},{id:"prizm",name:"Geo Prizm",year:1992,paint:"Mauve",color:11829143,type:"4-door sedan",plate:"MIKYFOO",length:4.335,width:1.655,height:1.33,base:2.43,radius:.287,top:48,power:4.45,grip:.81,braking:.77},{id:"crown",plate:"GETOCRZR",name:"Ford Crown Victoria",year:1989,paint:"Light gray",color:12501444,type:"Sedan",length:5.36,width:1.97,height:1.41,base:2.9,radius:.34,top:54,power:4.9,grip:.7,braking:.7}],of=oh.filter(i=>i.year);function po(i,t){let e=of[i%of.length];return e.id===t?.id?of.at(-1):e}function hr(i){let t={passat:.26,atlas:.32,odyssey:.36,element:.34,camry:.25,tempo:.235,prizm:.23,crown:.24};return[-i.width*.202,i.height-t[i.id],i.id==="odyssey"?-.21:i.id==="atlas"?-.07:.035]}function tp(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new we,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Q0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=Q0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Q0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new nn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Bt(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d");e(s,i,t);let r=new la(n);return r.colorSpace=wn,r.anisotropy=4,r}function Ut(i,t,e,n=0,s=0,r=0){let o=new Qe(t,e);return o.position.set(n,s,r),i.add(o),o}var af=new Map;function Ai(i){return i.isMaterial?i:(af.has(i)||af.set(i,new Rn({color:i,roughness:.63})),af.get(i))}var T_=new yn,w_=new bi(1,20,14);function B(i,t,e,n,s,r,o,a){let l=Ut(i,T_,Ai(t),e,n,s);return l.scale.set(r,o,a),l}function Yt(i,t,e,n,s,r,o,a){let l=Ut(i,w_,Ai(t),e,n,s);return l.scale.set(r,o,a),l}var A_=new yi(1,1,1,10);function Nt(i,t,e,n,s){let r=new U(...e),o=new U(...n),a=o.clone().sub(r),l=Ut(i,A_,Ai(t),...r.lerp(o,.5).toArray());return l.scale.set(s,a.length(),s),l.quaternion.setFromUnitVectors(new U(0,1,0),a.normalize()),l}function pe(i,t,e,n,s,r,o,a,l){let c=Bt(768,Math.max(64,Math.round(768*l/a)),(h,u,f)=>{h.fillStyle=n,h.fillRect(0,0,u,f),h.fillStyle=e,h.textAlign="center",h.textBaseline="middle",h.font="italic 900 "+f*.78+"px Arial",h.fillText(t,u/2,f*.54,u*.92)});return Ut(i,new Me(a,l),new Vt({map:c,transparent:n==="transparent"}),s,r,o)}function Gt(i){let t=new Map;for(let e of[...i.children]){if(!e.isMesh||e.material.transparent)continue;e.updateMatrix();let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();n.applyMatrix4(e.matrix),e.material.map||n.deleteAttribute("uv"),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(n),i.remove(e)}for(let[e,n]of t)Ut(i,tp(n),e)}function ur(i,t){i.position.copy(t.p),i.quaternion.setFromRotationMatrix(new Ie().makeBasis(t.right,t.right.clone().cross(t.dir),t.dir.clone().negate()))}function He(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}var fn=5.85,lf=[[0,13,fn],[310,17,fn],[440,16,13],[530,18,21],[625,25,31],[720,49,38],[800,30,27],[920,14,19],[1080,16,25],[1160,46,38],[1240,26,28],[1370,17,28],[1530,13,13],[1640,15,16],[1800,14,12],[2050,13,12],[2250,14,17],[2300,20,22],[2360,17,54],[2430,19,27],[2550,14,17],[2600,12,12],[2660,16,38],[2720,18,28],[2820,19,23],[2930,36,31],[3040,22,24],[3230,16,17],[3315,17,43],[3380,15,27],[3430,12,13],[3510,29,23],[3660,41,32],[3840,39,32],[3980,18,22],[4140,14,14],[4340,23,27],[4450,13,14],[4650,10,11],[4960,11,12],[5100,13,12],[5190,44,16],[5280,22,12],[5420,12,16],[5550,16,34],[5640,20,32],[5750,19,25],[5840,43,30],[5920,22,17],[6030,15,14],[6160,12,fn],[6300,12,fn],[Ae,13,fn]];function Mn(i,t){if(t>0&&hf(Vn(i)))return fn;let e=un(i),n=lf.findIndex(a=>a[0]>e),s=t<0?1:2,r=lf[n-1],o=lf[n];return ni(r[s],o[s],(e-r[0])/(o[0]-r[0]))}var Vn=i=>un(i+Ae/2)-Ae/2,Pe=i=>(i=ie(i,0,1),i*i*(3-2*i)),sp=i=>3+11*Pe((i+545)/146)*Pe((531-i)/170),hf=i=>i>=-398&&i<=348,Ba=i=>i>=-541&&i<=520;function cs(i){let t=ii(i);return ni(t,20.56,Pe((i+545)/146)*Pe((529-i)/180))}var kn=5,ae=521,zi=-1300,ki=-1800,tn=new Float32Array(ae*ae),fr=new Float32Array(ae*ae).fill(9999),cf=new Float32Array(ae*ae),rp=(i,t)=>Math.round((t-ki)/kn)*ae+Math.round((i-zi)/kn),ep=(i,t,e,n,s,r)=>Math.exp(-(((i-e)/s)**2+((t-n)/r)**2)),np=!1;function E_(){if(np)return;np=!0;for(let e=0;e<Ae;e+=4){let{p:n,right:s}=de(e),r=rp(n.x,n.z);for(let o=-38;o<=38;o++)for(let a=-38;a<=38;a++){let l=r+o*ae+a,c=zi+l%ae*kn-n.x,h=ki+(l/ae|0)*kn-n.z,u=c*c+h*h;if(u>=fr[l]**2)continue;let f=Math.sqrt(u),d=Math.sign(c*s.x+h*s.z);fr[l]=f,cf[l]=e;let p=Mn(e,d)+6,x=Pe((f-p)/37)*3.2;e>2170&&e<2640&&d>0&&(x+=10*Pe((f-p)/47)),e>4340&&e<5290&&d>0&&(x+=15*Pe((f-p)/60)),e>3400&&e<4e3&&d<0&&(x+=6*Pe((f-p)/45)),Math.abs(Vn(e))<520&&d>0&&(x=0),e>2750&&e<3390&&d>0&&(x*=.25),tn[l]=n.y+x}}let i=new Float32Array(ae*ae),t=tn.slice();for(let e=0;e<ae*ae;e++){let n=zi+e%ae*kn,s=ki+(e/ae|0)*kn,o=24+(7*Math.sin(n*.021+s*.009)+5*Math.cos(n*.033-s*.018)+7*Math.sin(s*.035))+14*ep(n,s,-420,-65,450,280)-20*ep(n,s,350,-896,720,420);tn[e]=ni(tn[e],o,Pe((fr[e]-72)/115)),i[e]=tn[e]}for(let e=0;e<56;e++){for(let n=ae+1;n<ae*(ae-1)-1;n++){let s=Pe((fr[n]-9)/38);s&&(i[n]=ni(tn[n],(tn[n-1]+tn[n+1]+tn[n+ae]+tn[n-ae])*.25,s))}tn.set(i)}for(let e=0;e<ae*ae;e++){if(fr[e]<70){let s=cf[e],r=de(s),o=zi+e%ae*kn-r.p.x,a=ki+(e/ae|0)*kn-r.p.z,l=Math.sign(o*r.right.x+a*r.right.z),c=l>0&&Ba(Vn(s))?Math.max(22,Mn(s,l)):Mn(s,l),h=Pe((fr[e]-c-3)/14);tn[e]=ni(t[e]-.37,tn[e]-.12,h)}let n=Math.min(e%ae,ae-e%ae-1,e/ae|0,ae-1-(e/ae|0));tn[e]=ni(-23,tn[e],Pe(n/34))}}function Gn(i,t){let e=ie((i-zi)/kn,0,ae-1.001),n=ie((t-ki)/kn,0,ae-1.001),s=Math.floor(e),r=Math.floor(n),o=r*ae+s,a=e-s,l=n-r;return a+l<=1?tn[o]*(1-a-l)+tn[o+1]*a+tn[o+ae]*l:tn[o+ae+1]*(a+l-1)+tn[o+ae]*(1-a)+tn[o+1]*(1-l)}var op=[[[720,-950],[885,-720],[917,-386],[905,100],[858,216],[522,274],[0,283],[-820,278],[-960,162]],[[-980,180],[-954,-390],[-919,-651],[-900,-1240]],[[870,117],[630,113],[378,122],[300,54],[285,-117],[370,-150],[502,-178],[570,-271],[554,-438],[493,-511],[440,-524],[425,-646],[354,-695]],[[-880,-538],[-648,-590],[-423,-564],[-236,-516],[-212,-400],[-188,-268],[-121,-196],[0,-139],[285,-117]],[[-746,-278],[-584,-268],[-432,-211],[-386,-99],[-258,-92],[-60,-123],[160,-145],[283,-201],[318,-295],[372,-330],[418,-450]],[[-236,-516],[-192,-670],[-195,-779],[-193,-913],[-174,-1046],[-193,-1181]],[[-361,-902],[-308,-830],[-194,-854],[-44,-933],[26,-901],[92,-799]],[[-800,88],[-551,114],[-250,126],[-213,57],[-8,64],[124,75],[287,54]],[[-453,95],[-524,27],[-560,-160],[-581,-265]],[[-328,-27],[-329,-121],[-210,-132],[-210,-21]],[[476,-63],[639,-102],[775,-90],[873,29]]],ip=[[-300,-127,495,102],[-238,-176,235,55],[-57,-203,92,38],[161,-105,101,80],[471,-107,103,68],[511,-302,36,38],[13,-708,145,50]],ah=[[42,-846],[10,-875],[-24,-900],[-51,-918],[-62,-901],[-22,-851],[37,-793],[66,-757],[102,-739],[147,-737],[171,-755],[157,-775],[109,-775],[81,-788],[85,-810],[103,-827],[121,-807],[155,-794],[187,-789],[207,-811],[184,-834],[142,-863],[113,-878],[87,-870],[71,-885],[86,-907],[68,-923],[44,-917],[53,-882],[63,-858],[46,-839],[10,-820]];function R_(i,t){for(let e of op)for(let n=1;n<e.length;n++){let[s,r]=e[n-1],o=e[n][0]-s,a=e[n][1]-r,l=ie(((i-s)*o+(t-r)*a)/(o*o+a*a),0,1);if((s+l*o-i)**2+(r+l*a-t)**2<81)return!0}return!1}function ap(i){E_();let t=He(1839),e=[];for(let l=-1430;l<400;l+=9)for(let c=-1070;c<1070;c+=9){let h=c+t()*8,u=l+t()*8,f=rp(h,u),d=fr[f],p=cf[f],x=t();if(d<Mn(p,1)&&d<Mn(p,-1))continue;let m=de(p),g=(h-m.p.x)*m.right.x+(u-m.p.z)*m.right.z>0?1:-1;if(d<Mn(p,g)+7||h>-490&&h<306&&u>-240&&u<72||h>260&&h<750&&u>-432&&u<145||h>-160&&h<290&&u<-541&&u>-962||h<-472&&u<-65&&u>-436&&h>-723&&t()>.08||ip.some(([S,A,b,w])=>h>S-8&&h<S+b+8&&u>A-8&&u<A+w+8))continue;let y=p>4370&&p<5360||p>3490&&p<4230&&g<0||p>1690&&p<2190&&g>0,_=Math.sin(h*.029+u*.018)+Math.sin(u*.047)+Math.cos(h*.056-u*.008),M=d<82&&(p<850||p>5550||p>1040&&p<1630||p>2190&&p<3530||p>3540&&p<4050&&g>0);x>(y&&d<146?.9:M?.035:_>.1?.77:.065)||R_(h,u)||d<62&&[702,1165,2358,2908,3314,5839].some(S=>Math.abs(S-p)<80)||p>5050&&p<5350&&d<Mn(p,g)+22||e.push({x:h,z:u,h:10+t()*12,tint:.65+t()*.49})}let n=(ae-1)*kn,s=Bt(3072,3072,(l,c)=>{l.scale(c/n,c/n),l.translate(-zi,-ki),l.fillStyle="#849846",l.fillRect(zi,ki,n,n);for(let u=0;u<36e3;u++)l.fillStyle=t()<.5?"#62713924":"#b5b96920",l.beginPath(),l.ellipse(zi+t()*n,ki+t()*n,5+t()*23,5+t()*18,0,0,6.29),l.fill();l.lineJoin="round",l.lineCap="round";function h(u,f,d){l.lineWidth=f,l.strokeStyle=d,l.beginPath(),u.forEach(([p,x])=>l.lineTo(p,x)),l.stroke()}for(let u of op)h(u,9,"#a7a28b"),h(u,6.5,"#797973");for(let[u,f,d,p]of ip){l.fillStyle="#818182",l.fillRect(u,f,d,p);for(let x=u+5;x<u+d;x+=6)l.fillStyle="#cccac1",l.fillRect(x,f+2,.55,11),l.fillRect(x,f+p-13,.55,11)}h([...ah,ah[0]],10,"#c7baa3"),h([...ah,ah[0]],7,"#545553");for(let{x:u,z:f,h:d}of e)l.fillStyle="#19241169",l.beginPath(),l.ellipse(u+4,f+3,d*.52,d*.37,.5,0,6.29),l.fill()});s.flipY=!1;let r=new Me(n,n,ae-1,ae-1);r.rotateX(-Math.PI/2),r.translate(zi+n/2,0,ki+n/2);for(let l=0;l<ae*ae;l++)r.attributes.position.setY(l,tn[l]),r.attributes.uv.setY(l,(l/ae|0)/(ae-1));r.computeVertexNormals();let o=new ti({map:s});for(let l=0;l<ae-1;l+=65)for(let c=0;c<ae-1;c+=65){let h=new we,u=[];for(let f of["position","normal","uv"])h.setAttribute(f,r.attributes[f]);for(let f=l;f<l+65;f++)for(let d=c;d<c+65;d++){let p=f*ae+d;u.push(p,p+ae,p+1,p+ae,p+ae+1,p+1)}h.setIndex(u),h.boundingSphere=new gi(new U(zi+(c+32.5)*kn,20,ki+(l+32.5)*kn),241),Ut(i,h,o)}let a=Ut(i,new Me(16e3,16e3),new Vt({color:7439180}),0,-23,0);return a.rotation.x=-Math.PI/2,a.userData.ground=!0,e}var mo=(i,t)=>[[645,810,-1],[1115,1243,-1],[2298,2416,1],[2614,2724,1],[2890,3e3,-1],[3260,3371,1],[3500,3912,-1],[5140,5260,-1],[5794,5930,-1]].some(([e,n,s])=>s===t&&i>=e&&i<n);function dr(i){return Math.asin(ie(i.side/Math.max(1,i.v),-.95,.95))+(i.slip??0)}function lp({player:i,inPit:t,spec:e,free:n},s,r){if(n){let{p,dir:x}=sh(i,e),m=s?0:K0(i,x,r<1?9:7.5),g=p.clone().addScaledVector(x,-m);g.y=p.y+(s?1.15:Math.min(3.16,e.height+1.85));let y=p.addScaledVector(x,12);return y.y=g.y-(s?1.15-6*x.y:2.25+Math.max(0,6-m)*1.25),{pos:g,aim:y,fov:(s?69:55)+(r<1?12:0)}}let o=de(i.s,i.x),a=r<1.17,l=!!e?.year,c;if(s){let p=o.right.clone().cross(o.dir),[x,m,g]=l?hr(e):[0,1.098,-.035];c=o.p.addScaledVector(p,m).addScaledVector(o.dir,-g).addScaledVector(o.right,x)}else{let p=(a?8.6:6.85)+(l?e.height-.76:0);c=de(i.s-p,i.x*(t?1:.95)).p,c.y+=l?e.height+1.65:2.52}let h=de(i.s+(s?13:7.8),i.x*(t?1:.91)).p;if(t)h.addScaledVector(o.right,i.side*.058+(l&&s?hr(e)[0]:0));else{let p=dr(i);s?h.copy(o.p).addScaledVector(o.dir,13*Math.cos(p)).addScaledVector(o.right,13*Math.sin(p)):h.addScaledVector(o.right,7*Math.sin(p))}let u=(de(i.s+21).p.y-de(i.s-15).p.y)/36,f=(s?-.095:l?-.193:-.143)+u*(s?.45:.32);h.y=c.y+Math.hypot(h.x-c.x,h.z-c.z)*f;let d=(s?69:51)+(a?10:0)+i.v*.052;return{pos:c,aim:h,fov:d}}function C_(i,t){let e=Vn(i);return Math.abs(t)<=ii(i)||t>0&&Ba(e)&&t<=cs(e)?"rubber":mo(un(i),Math.sign(t))?Math.abs(t)>=11?"gravel":"rubber":"grass"}function I_(i,t){let{player:e,spec:n,free:s}=i,r=s?e.yaw:dr(e),o=Math.sin(r),a=Math.cos(r),l=n.base/2,c=t*n.width*.41,h=c*a-l*o,u=l*a+c*o,f,d,p;if(s){let g=e.x+h,y=e.z+u;f=new U(g,rf(g,y),y),d=new U(a,0,o),p=ih(g,y)>0||Fa.some(([_,M,S,A])=>Math.abs(g-_)<S/2&&Math.abs(y-M)<A/2)?"grass":"rubber"}else{let g=e.s-u,y=e.x+h,_=de(g,y);f=_.p,d=_.right.multiplyScalar(a).addScaledVector(_.dir,-o),p=C_(g,y)}f.y+=.026;let x=p!=="rubber",m=x?.78:e.crash?.92:e.skid;return d.multiplyScalar((n.year?.127:.195)*(x?1.22:1)),{point:f,right:d,kind:p,strength:m}}function cp(i){let e=new we;function n(_,M){let S=new nn(new Float32Array(16384*M),M);return S.setUsage(Cu),e.setAttribute(_,S),S}let s=n("position",3),r=n("color",4),o=n("uv",2),a=[];for(let _=0;_<4096*4;_+=4)a.push(_,_+1,_+2,_+2,_+1,_+3);e.setIndex(a),e.setDrawRange(0,0);let l=Bt(64,128,_=>{for(let M=0;M<64;M++)for(let S=0;S<128;S++){let A=Math.min(M,63-M),b=Math.abs(M-17)<2||Math.abs(M-46)<2;_.fillStyle="rgba(255,255,255,"+Math.min(1,A/6)*(b?.36:.64+Math.random()*.36)+")",_.fillRect(M,S,1,1)}});l.wrapT=_n;let c=new Qe(e,new Vt({map:l,vertexColors:!0,transparent:!0,depthWrite:!1,side:De,forceSinglePass:!0}));c.frustumCulled=!1,i.add(c);let h={rubber:new Qt(1118223),grass:new Qt(4795927),gravel:new Qt(7886905)},u=0;function f(_,M,S){let A=u*4;for(let b=0;b<4;b++){let w=b<2?_:M,v=A+b,T=h[w.kind],R=w.point.clone().addScaledVector(w.right,b%2?1:-1);s.setXYZ(v,R.x,R.y,R.z),r.setXYZW(v,T.r,T.g,T.b,w.strength),o.setXY(v,b%2,b<2?0:S)}for(let b of[s,r,o])b.addUpdateRange(A*b.itemSize,4*b.itemSize),b.needsUpdate=!0;e.setDrawRange(0,Math.max(e.drawRange.count,(u+1)*6)),u=(u+1)%4096}let d=Bt(64,64,_=>{let M=_.createRadialGradient(32,32,0,32,32,32);M.addColorStop(0,"white"),M.addColorStop(1,"#ffffff00"),_.fillStyle=M,_.fillRect(0,0,64,64)}),p=Array.from({length:64},()=>{let _=new ns(new Ni({map:d,depthWrite:!1}));return i.add(_),_.visible=!1,_}),x=0;function m(_,M){let S=p[x++%p.length];S.position.copy(_.point),S.position.y+=.16,S.material.color.set(_.kind==="grass"?11898974:14599324),S.visible=!0,S.userData={age:0,drift:Math.random()*2-1,lift:.6+Math.random(),power:ie(M/28,.2,1)}}let g,y=[];return(_,M)=>{if(g!==_){g=_,y=[],e.setDrawRange(0,0),u=0;for(let A of p)A.visible=!1}let{player:S}=_;if(_.inPit||!S||S.v<.5)y=[];else for(let A of[-1,1]){let b=I_(_,A),w=y[(A+1)/2],v=w?.point.distanceTo(b.point)??1/0;v<.32||(y[(A+1)/2]=b,!(v>12||!w.strength&&!b.strength)&&(f(w,b,v),b.kind!=="rubber"&&S.v>2&&m(b,S.v)))}for(let A of p)if(A.visible){let b=A.userData;b.age+=M,A.position.y+=M*b.lift,A.position.x+=M*b.drift,A.scale.setScalar(.52+b.power*(.52+3.1*b.age)),A.material.opacity=.42*b.power*Math.max(0,1-b.age)**2,A.visible=b.age<1}}}var lh=1381920,P_=3158075,go=16775921,hp=9966901,up=15382880,fp=[15049849,10838850,15777685,8472367,13009235],dp=[3351068,1512730,12351804,2693404,7223075],pp=[3708322,14983225,5667504,12276064,5862732,9794988],L_=new bi(1,10,8),D_=new yi(.225,.176,.47,12),U_=new yi(.19,.185,.135,16),N_=new yi(.116,.085,.19,12),en=(i,t,e,n,s,r,o,a)=>{let l=Ut(i,L_,Ai(t),e,n,s);return l.scale.set(r,o,a),l};function F_(i,t,e){let n=t==="usher",s=t!=="guest",r=fp[e%fp.length],o=dp[e%dp.length],a=n?lh:s?go:pp[(e+Math.floor(e/6))%pp.length],l=s?lh:e%2?2701133:4473680,c=!s&&e%2===0;en(i,2167583,0,.005,0,.36,.009,.24);for(let h of[-1,1]){let u=h*.106,f=h*.045;Nt(i,l,[u,.88,0],[u,.48,f+.025],.088),Nt(i,l,[u,.49,f+.025],[u*1.2,.087,f],.076),en(i,s?1184279:14866892,u*1.2,.061,f+.048,.082,.061,.146);let d=[h*.208,1.379,0],p=[h*.262,1.111,.048],x=c?[h*.133,1.19,.285]:t==="counter"?[h*.18,1.13,.286]:n?[h*.214,.87,.132]:[h*.269,.857,.054];Nt(i,a,d,p,.073),en(i,a,...d,.08,.077,.086),en(i,a,...p,.073,.074,.07),Nt(i,a,p,x,.061),n&&en(i,go,...x,.056,.041,.052),en(i,r,x[0],x[1]-.048,x[2]+.016,.047,.079,.053)}if(en(i,l,0,.89,0,.194,.14,.132),Ut(i,D_,Ai(a),0,1.172,0).scale.z=.69,en(i,a,0,1.373,0,.241,.092,.151),Nt(i,r,[0,1.4,0],[0,1.58,0],.077),s){B(i,go,0,1.249,.134,.225,.388,.042);for(let h=0;h<4;h++)en(i,lh,0,1.105+h*.067,.16,.009,.009,.006);for(let h of[-1,1])B(i,go,h*.063,1.414,.132,.115,.073,.055).rotation.z=h*.39,n&&(B(i,lh,h*.145,1.216,.124,.121,.46,.054).rotation.z=-h*.21,B(i,P_,h*.092,1.257,.16,.055,.387,.02).rotation.z=-h*.4),en(i,hp,h*.047,1.388,.18,.049,.044,.027).rotation.z=h*.21;if(en(i,6426666,0,1.388,.199,.023,.026,.021),B(i,up,.157,1.301,.161,.083,.035,.013),n){Ut(i,U_,Ai(hp),0,1.014,.015).scale.z=.85;for(let h of[.982,1.017,1.052])B(i,7212841,0,h,.178,.249,.008,.01)}}en(i,r,0,1.619,.011,.121,.156,.124),en(i,o,0,1.719,-.01,.135,.099,.137),en(i,o,0,1.647,-.067,.129,.134,.083),e%3===0&&en(i,o,0,1.707,-.158,.088,.085,.099),e%3===1&&(en(i,o,-.051,1.73,.071,.084,.052,.067).rotation.z=.32),e%3===2&&en(i,o,0,1.56,-.093,.143,.192,.065);for(let h of[-1,1])en(i,r,h*.118,1.61,0,.023,.038,.022),en(i,2562081,h*.048,1.632,.124,.011,.014,.009),B(i,o,h*.049,1.661,.123,.042,.008,.007);if(en(i,r,0,1.602,.133,.017,.025,.019),en(i,8994363,0,1.563,.126,.029,.006,.005),c){Ut(i,N_,Ai(13313071),0,1.197,.294);for(let h=-2;h<=2;h++)B(i,go,h*.037,1.197,.401-.009*h*h,.016,.174,.009);for(let h=0;h<12;h++)en(i,h%2?up:go,.072*Math.cos(h*2.4),1.3+.019*(h%3),.294+.063*Math.sin(h*2.4),.035,.033,.034)}}function mp(i){let t=new ce;i.add(t);let e=new Map,n=0;function s(o,a,l,c,h=1){let u=new ce;F_(u,o,n++),u.position.set(a,o==="counter"?.245:.132,l),u.rotation.y=c,u.scale.setScalar(h),u.updateMatrixWorld();for(let f of u.children)e.has(f.geometry)||e.set(f.geometry,[]),e.get(f.geometry).push(f)}for(let o of[-3.68,-1.22,1.22,3.68])s("counter",o,-21.51,-o*.046,1.02);for(let o of[-1,1])s("usher",o*8.86,-20.45,-o*.44,1.05),s("usher",o*6.2,-6.1,-o*.92),s("guest",o*10.3,-7.3,-o*1.92,.97),s("guest",o*9.3,-7.6,o*1.23,1.04),s("guest",o*5.3,-18.78,-o*2.81,o<0?1.04:.95),o<0?s("guest",-4.26,-18.95,-2.34,.94):s("guest",6.31,-18.17,-1.81,1.02),s("usher",o*15,-21.93,-o*.81),s("guest",o*20,-11.66,-o*2.18),s("guest",o*18.88,-12.03,o*1.59,1.04),s("guest",o*26,-21.98,-o*.6,.97),s("usher",o*34,-11.57,-o*1.95,1.03),s("guest",o*37,-21.9,o*.85);s("guest",-49,-11.52,-2.08),s("guest",-50,-12.01,1.2,.95),s("usher",-60,-22.47,.8);let r=new Rn({roughness:.8});for(let[o,a]of e){let l=new _i(o,r,a.length);a.forEach((c,h)=>{l.setMatrixAt(h,c.matrixWorld),l.setColorAt(h,c.material.color)}),t.add(l)}}var Es=2300197,uf=10165042,Rs=15381088,xo=new Vt({color:16769956});function gp(i){let t=cr.map(e=>B_(i,e));return e=>t.forEach((n,s)=>n(e.doors[s]))}function B_(i,{x:t,z:e,nx:n,nz:s,panels:r}){let o=new ce;o.position.set(t,0,e),o.rotation.y=Math.atan2(n,s),i.add(o);let a=new ce,l=new ce,c=He(42);o.add(a,l);let h=new Rn({color:2638928,transparent:!0,opacity:.76,roughness:.19});for(let x=0;x<r;x++){let m=(x-(r-1)/2)*1.32;B(a,h,m,1.88,0,1.29,3.5,.065);for(let g of[-1,1])B(a,15326672,m+g*.63,1.89,0,.06,3.6,.16),B(a,15326672,m,1.89+g*1.7,0,1.32,.21,.16);B(a,Rs,m,1.41,0,1.3,.076,.19)}Gt(a);let u=new we;u.setAttribute("position",new he([-.6,-.5,0,.6,-.35,0,.2,.7,0],3));let f=new _i(u,new Vt({side:De,color:13890815,transparent:!0,opacity:.78}),r*38);l.add(f);let d=Array.from({length:f.count},()=>({x:(c()-.5)*r*1.32,y:.3+c()*3.25,vx:(c()-.5)*r*1.32,vy:c()*4,vz:1+c()*8,spin:c()*18,size:.05+c()*.34})),p=new Ye;return({age:x,direction:m})=>{a.visible=x===null,l.visible=x!==null&&x<1.65,l.visible&&(d.forEach(({x:g,y,vx:_,vy:M,vz:S,spin:A,size:b},w)=>{p.position.set(g+x*_,y+M*x-6*x*x,m*x*S),p.rotation.set(x*A,w+x*7,x*13),p.scale.setScalar(p.position.y<.15?0:b),p.updateMatrix(),f.setMatrixAt(w,p.matrix)}),f.instanceMatrix.needsUpdate=!0,f.computeBoundingSphere())}}function O_(i){B(i,Es,0,2.72,-23.8,17,5.4,.35),B(i,uf,0,.59,-20.61,16,.93,1.2),B(i,Es,0,1.11,-20.6,16.2,.16,1.4);for(let n of[.3,.97])B(i,Rs,0,n,-19.99,16,.066,.06);for(let n=-7;n<=7;n++)B(i,Rs,n,.63,-19.98,.028,.64,.04);B(i,uf,0,4.64,-21.65,17,1.18,4);for(let n of[4.09,5.18])B(i,xo,0,n,-19.62,17,.07,.07);pe(i,"C O N C E S S I O N S","#fff3d2","#97172c",0,4.62,-19.61,9.7,.91);for(let n of[-1,1]){for(let s=0;s<6;s++)Yt(i,xo,n*(5.35+s*.5),4.62,-19.59,.085,.085,.085);B(i,5707562,n*10.75,2.7,-23.94,4.5,5.22,.12);for(let s of[.39,3.52,4.95])B(i,Rs,n*10.75,s,-23.84,4.5,.09,.1);pe(i,n<0?"\u2190  THEATERS  1 \u2013 8":"THEATERS  9 \u2013 14  \u2192","#ffda87","#351e28",n*12.3,2.74,-23.78,5.65,.78)}["POPCORN","CANDY","COMBOS","DRINKS","PIZZA"].forEach((n,s)=>{let r=(s-2)*3.12,o=Bt(512,288,(a,l,c)=>{a.fillStyle=["#ad2733","#0a5c68","#b64718","#186483","#a32136"][s],a.fillRect(0,0,l,c),a.fillStyle="#fff1c6",a.font="900 64px Arial",a.fillText(n,26,76),a.font="bold 34px Arial",[["Classic","Caramel","Kettle"],["Chocolate","Gummies","Licorice"],["Matinee","Double feature","Family"],["Soda","Lemonade","Iced tea"],["Cheese","Pepperoni","Deluxe"]][s].forEach((u,f)=>{a.fillText(u,28,143+f*54),a.fillText("$"+([5,3,9,3,6][s]+f)+".00",382,143+f*54)})});Ut(i,new Me(2.98,1.68),new Vt({map:o}),r,3.04,-22.6)});let e=He(8);for(let n of[-1,1]){let s=n*6.65;B(i,uf,s,2.87,-20.61,1.9,.37,1),pe(i,"POPCORN","#ffe393","#aa1725",s,2.88,-20.09,1.72,.3);for(let r of[-1,1])B(i,Rs,s+r*.85,2.12,-20.17,.065,1.35,.065);B(i,16760130,s,1.47,-20.55,1.62,.58,.78);for(let r=0;r<65;r++)Yt(i,r%3?16768118:16773301,s+e()*1.48-.74,1.74+e()*.25,-20.8+e()*.52,.11,.11,.11);for(let r of[2,4.5])B(i,Es,r*n,1.31,-20.6,.18,.3,.22),B(i,Es,r*n,1.55,-20.6,.67,.4,.12),B(i,2716548,r*n,1.55,-20.52,.57,.3,.05)}}function xp(i,t){let e=Bt(256,256,(r,o,a)=>{r.fillStyle="#361d32",r.fillRect(0,0,o,a);for(let l=0;l<4;l++)for(let c=0;c<4;c++)r.save(),r.translate(32+64*l,32+64*c),r.rotate(Math.PI/4),r.strokeStyle=(l+c)%2?"#793742":"#592b47",r.lineWidth=4,r.strokeRect(-20,-20,40,40),r.fillStyle="#c07e50",r.fillRect(-3,-3,6,6),r.restore()});e.wrapS=e.wrapT=_n;let n=new Vt({map:e});function s(r,o,a,l){let c=new Me(a,l),h=c.attributes.uv;for(let u=0;u<h.count;u++)h.setXY(u,h.getX(u)*a/3,h.getY(u)*l/3);Ut(i,c,n,r,.131,o).rotation.x=-Math.PI/2,B(i,Es,r,5.38,o,a,.2,l)}s(-13.25,-17,118.5,14),s(0,-7.25,26,5.5),s(0,-2,5.28,5);for(let r=-70;r<=44;r+=4)for(let o of[-12,-17,-22])B(i,xo,r,5.24,o,1.65,.09,.42);for(let r of[-1,-4,-7])B(i,xo,0,3.65,r,3,.05,.15);for(let r of[-1,1]){let o=r<0?-72.5:46,a=Math.abs(o)-13,l=r*(13+a/2);for(let c of[-10,-24]){let h=c===-10?-1:1;B(i,5707562,l,2.7,c+h*.04,a,5.22,.08);for(let u of[.39,3.52,4.95])B(i,Rs,l,u,c+h*.11,a,.09,.09);B(i,xo,l,4.81,c+h*.11,a,.045,.1)}B(i,Es,o-r*.2,4.57,-17,.42,1.8,14);for(let c of[-10.2,-23.8])B(i,Es,o-r*.2,1.85,c,.42,3.7,.4);pe(i,"EXIT","#fff","#0a704c",o-r*.46,4.58,-17,3.3,1).rotation.y=-r*Math.PI/2;for(let c=0;c<(r<0?8:6);c++){let h=r*(18+Math.floor(c/2)*(r<0?15:11)),u=c%2?-1:1,f=u>0?-24:-10;B(i,Es,h,1.79,f+u*.17,3.8,3.32,.18);for(let m of[-1,1])B(i,8790585,h+m*.83,1.68,f+u*.28,1.6,3.04,.09),B(i,Rs,h+m*.83,1.48,f+u*.37,1.43,.095,.12),B(i,xo,h+m*2.35,2.34,f+u*.21,.17,1.4,.18);let d=(r<0?1:9)+c,p=h+r*3.65;B(i,Rs,p,1.91,f+u*.13,1.6,2.32,.16);let x=Ut(i,new Me(1.46,2.19),new Vt({map:t[d-1]}),p,1.91,f+u*.23);x.rotation.y=u>0?0:Math.PI,pe(i,"THEATER  "+d,"#ffe3a4","#251621",h,4.15,f+u*.24,4.3,.96).rotation.y=u>0?0:Math.PI}}O_(i),mp(i)}var z_=[["American History X","#ddd9ce","#fff"],["Fight Club","#250d24","#ffd7ec"],["The Matrix","#010e12","#aeffcd"],["Office Space","#fffaf0","#262222"],["A Night at the Roxbury","#180933","#64f9ff"],["Gladiator","#e8b361","#ffe8b0"],["There's Something About Mary","#fff6eb","#ab1536"],["Blade","#110e18","#ddd"],["Rush Hour","#f5251e","#ffe051"],["American Pie","#fff1cc","#492629"],["Eyes Wide Shut","#220d40","#ffda93"],["Mission: Impossible 2","#211619","#ffdeaf"],["American Psycho","#e6e5de","#1b2532"],["Snatch","#ffd321","#181716"]];function _p(i){let[t,e,n]=z_[i],s=He(272+i),r=Bt(400,600,o=>{o.scale(4/3,4/3);let a=(f,d,p,x,m,g=0)=>{o.fillStyle=f,o.beginPath(),o.roundRect(d,p,x,m,g),o.fill()},l=(f,d)=>{o.fillStyle=f,o.fill(new Path2D(d))},c=(f,d,p,x)=>{o.fillStyle=f,o.beginPath(),o.arc(d,p,x,0,Math.PI*2),o.fill()};function h(f,d,p,x=n,m="Arial",g=268){o.fillStyle=x,o.font="900 "+p+"px "+m,o.textAlign="center",o.fillText(f,150,d,g)}function u(f,d,p=195){o.save(),o.translate(150,p),o.rotate(f),o.translate(-150,-p),d(),o.restore()}switch(a(e,0,0,300,450),t){case"American History X":for(let f=0;f<12;f++)a("#66635e",0,20+f*24,300,1);l("#191919","M0 0H90L150 97 217 0H300L199 151 300 284H202L146 207 91 284H0L99 144Z"),a("#181818",0,284,300,166),h("AMERICAN",339,48),h("HISTORY",391,54,"#ece9df","Arial",196),u(-.12,()=>h("X",265,230,"#b4181d"));break;case"Fight Club":for(let f=0;f<120;f++){let d=s()*300,p=s()*450,x=s()*17;c("#ff8abe38",d,p,x),c(e,d+1,p+1,x*.87)}u(-.28,()=>{a("#9b245e",21,112,258,186,37),a("#fd61ad",21,94,258,182,37),a("#ff96cc",32,104,236,160,28),a("#ee509e",36,110,228,150,25),h("FIGHT",181,75,"#ffe1ee","Arial",202),h("CLUB",244,75,"#ffe1ee","Arial",202)});break;case"The Matrix":o.font="bold 14px monospace";for(let f=0;f<300;f+=13){let d=s()*260+36;for(let p=d;p>0;p-=14)o.fillStyle=p===d?"white":"rgba(35,253,134,"+s()+")",o.fillText(s()>.5?"1":"0",f,p)}h("T H E",313,24),h("MATRIX",384,74,n,"Georgia");break;case"Office Space":a("#222838",102,85,96,172,42);for(let f=0;f<43;f++){let d=81+s()*99,p=68+s()*190;u(s()*.4-.2,()=>{a("#241b1c33",d+2,p+4,43,43),a(f%2?"#ffdc27":"#ffed65",d,p,43,43),a("#a7752566",d+6,p+11,27,1)})}h("office",351,69,"#cb241c"),h("space",397,67);break;case"A Night at the Roxbury":for(let f=0;f<24;f++)u(f*Math.PI/12,()=>a("#c028912e",149,-90,13,285));c("#ff40b1",150,163,102);for(let f=-9;f<=9;f++)for(let d=-9;d<=9;d++)f*f+d*d<80&&a(["#70f5ff","#fbf7ff","#525dcf","#d42bad"][Math.floor(s()*4)],144+f*11,157+d*11,10,10);h("A NIGHT AT THE",319,29),h("ROXBURY",383,69,"#ff5cca");break;case"Gladiator":c("#fff0be",151,135,89),l("#995726","M0 160L300 82V450H0Z");for(let f=0;f<8;f++){let d=145-10*f;a("#492c1d",f*40,d+60,29,180,15),a("#492c1d",f*40,d+10,29,44,14)}l("#221d1a","M0 273L300 222V450H0Z"),h("GLADIATOR",359,48,n,"Georgia");break;case"There's Something About Mary":for(let f=0;f<12;f++)u(f*Math.PI/6,()=>a("#ffc527",132,29,36,108,18),160);c("#e94157",150,160,51),o.save(),o.translate(0,-35),l("#fff","M150 228C74 171 139 151 150 181C161 151 226 171 150 228"),o.restore(),h("there\u2019s something",304,29),h("about",333,30),h("Mary",399,83,"#eb324a","Georgia");break;case"Blade":c("#b21426",150,158,111);for(let f=0;f<4;f++)l(f%2?"#181520":"#fff3ec","M"+(f*60+80)+" 0l32 0 -127 316Z");h("B L A D E",377,65);break;case"Rush Hour":for(let f=0;f<17;f++)u(-.55,()=>a("#ffad28",-100,20+f*19,s()*420,5));o.save(),o.translate(0,-27),c("#191418",150,157,111),c("#ffdd42",150,157,99),l("#15151a","M141 73H159V151L223 180 216 196 141 165Z"),o.restore(),u(-.1,()=>{h("RUSH",324,78,"#15151a"),h("HOUR",392,83,"white")});break;case"American Pie":c("#774335",150,161,119),c("#eb9b37",150,155,117),c("#af3b22",150,155,99);for(let f of[-.72,.72])u(f,()=>{for(let d=-3;d<=3;d++){let p=Math.sqrt(1e4-(d*29)**2);a("#ffca6a",143+d*29,155-p,14,p*2,6)}},155);h("AMERICAN",331,46,"#234e89"),h("PIE",398,83,"#c62428");break;case"Eyes Wide Shut":for(let f=0;f<9;f++)c("#4f1d64",f*39,0,83);l("#e4ad54","M15 111Q105 98 150 150Q195 98 285 111Q274 223 186 204L150 244 114 204Q26 223 15 111");for(let f of[-1,1])u(f*.23,()=>a(e,150+f*69-38,151,76,33,17));h("EYES",294,51,n,"Georgia"),h("WIDE",345,51,n,"Georgia"),h("SHUT",395,51,n,"Georgia");break;case"Mission: Impossible 2":for(let f=0;f<165;f++)u(-.48,()=>a(f%2?"#ff4113":"#ff9d13",s()*330,s()*299,s()*164,s()*6));h("2",269,280,"#ff5411"),h("MISSION:",340,51),h("IMPOSSIBLE",387,47,"white");break;case"American Psycho":l("#202635","M0 36L150 283 300 36V450H0Z"),l("#ab1627","M117 54H183L162 94 182 239 150 286 118 239 138 94Z");for(let f=0;f<51;f++)c("#b01a29",s()*150,s()*172,s()**3*10);h("AMERICAN",333,47,"white","Georgia"),h("PSYCHO",384,55,"#ff393c","Georgia");break;case"Snatch":u(-.17,()=>{l(n,"M25 133L75 76H225L275 133 150 278Z"),l(e,"M53 126L78 95 103 126ZM119 126L150 94 181 126ZM197 126L222 95 247 126ZM54 142H101L131 233ZM117 142H183L150 249ZM199 142H246L169 233Z")}),h("snatch.",374,92)}for(let f=0;f<9500;f++)a(f%2?"#ffffff1a":"#00000015",s()*300,s()*450,1,1);for(let f=0;f<3;f++)for(let d=49;d<250;d+=4)a(n,d,417+f*5,s()*3,3)});return r.name=t,r}function yp(i){i.background=new Qt(1054764),i.fog=new Ys(1515833,.004);let t=new $s(10733311,7955590,.46),e=new Ks(9812735,.34);e.position.set(50,70,-100),i.add(t,e);let n=Ut(i,new bi(5200,48,24),new En({side:on,depthWrite:!1,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
     varying vec3 d;
     void main(){
       vec3 v=normalize(d);
       float h=max(v.y,0.);
       vec3 col=mix(vec3(.023,.026,.065),vec3(.001,.003,.016),smoothstep(0.,.48,h));
       col+=vec3(.055,.018,.007)*exp(-h*13.);
       float r=distance(v,normalize(vec3(.51,.31,-1.)));
       col+=vec3(.47,.66,1.)*(.19*exp(-r*25.)+.025*exp(-r*6.));
       col=mix(col,vec3(.87,.92,1.),1.-smoothstep(.017,.019,r));
       gl_FragColor=vec4(col,1.);
       #include <colorspace_fragment>
     }`})),s=He(918),r=[];for(let l=0;l<1600;l++){let c=s()*2*Math.PI,h=.08+s()*.92,u=Math.sqrt(1-h*h);r.push(new U(u*Math.cos(c),h,u*Math.sin(c)).multiplyScalar(4800))}n.add(new aa(new we().setFromPoints(r),new jr({color:12902143,size:1.25,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.52})));let o=new Qt(16772047),a=[-1,1].map(l=>{let c=new wa(16774103,210,53,.47,.79,1.45);return i.add(c,c.target),{side:l,light:c}});return i.userData.updateLights=({player:l,spec:c})=>{let h=Math.sin(l.yaw),u=-Math.cos(l.yaw),f=Math.min(l.x+72.5,46-l.x,-l.z,l.z+24),d=ws.smoothstep(f,-2,5),p=1-ws.smoothstep(Math.hypot(l.x,l.z),1,18);t.intensity=ws.lerp(.46+p,2.3,d),t.color.setHex(10733311).lerp(o,d);for(let{side:x,light:m}of a){let g=x*c.width*.34,y=c.length*.5+.08;m.position.set(l.x+h*y-u*g,c.height*.43+d*.13,l.z+u*y+h*g),m.target.position.set(l.x+h*16-u*g*2,0,l.z+u*16+h*g*2),m.intensity=ws.lerp(210,12,Math.max(d,p*.89))}},n}function vp(i){function t(n,s){n.save(),n.fillStyle="#000",n.fillRect(0,0,1024,1024),n.scale(3,3),n.translate(240,100),n.globalCompositeOperation="lighter";function r(o,a,l,c,h){n.save(),n.translate(o,a),n.scale(l,c);let u=n.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,h),u.addColorStop(1,"transparent"),n.fillStyle=u,n.fillRect(-1,-1,2,2),n.restore()}ls.forEach(({kind:o,x:a,z:l},c)=>{s?.[c]||(o==="lot"&&r(a,l,24,24,"#aabde3"),o==="globe"&&r(a,l,10,10,"#ffcc91"))});for(let o of[-1,1])r(o*24,0,17,11,"#ffc181");r(0,0,10,16,"#ffbd75");for(let o of[-72,46])r(o,-17,11,9,"#cd925a");n.restore()}let e=Bt(1024,1024,n=>t(n));e.channel=1;for(let n of i.children){if(!n.isMesh||n.material.transparent||!n.material.isMeshStandardMaterial&&!n.material.isMeshLambertMaterial)continue;let s=n.geometry.attributes.position,r=new Float32Array(s.count*2);for(let o=0;o<s.count;o++)r[o*2]=(s.getX(o)+240)*3/1024,r[o*2+1]=1-(s.getZ(o)+100)*3/1024;n.geometry.setAttribute("uv1",new nn(r,2)),n.material=n.material.clone(),n.material.lightMap=e,n.material.lightMapIntensity=3.1}return n=>{t(e.image.getContext("2d"),n),e.needsUpdate=!0}}function Mp(i){let t=Bt(128,128,e=>{let n=e.createRadialGradient(64,64,0,64,64,64);for(let[s,r]of[[0,1],[.1,.61],[.26,.18],[.57,.05],[1,0]])n.addColorStop(s,"rgba(255,255,255,"+r+")");e.fillStyle=n,e.fillRect(0,0,128,128)});return(e,n,s,r,o)=>{let a=new ns(new Ni({map:t,color:o,blending:js,depthWrite:!1}));return a.position.set(e,n,s),a.scale.set(r,r,1),i.add(a),a}}var _o=1.55,ch=1.67,hh=[];for(let i of[0,2,4,5,7,10,11,13]){let t=wi[i],e=-Math.sign(de(t.s).k);for(let n=1;n<=(i===5?3:5);n++){let s=t.s-42-n*30.48;hh.push({number:n,s,x:e*(ii(s)+.75+_o/2)})}}function bp({player:i,spec:t,time:e,brokenMarkers:n}){if(!i.v||Math.abs(i.x)<2)return;let s=un(i.s),r=_o/2,o=t.length/2,a=t.width/2;for(let l of hh){let c=l.s-s,h=l.x-i.x;if(Math.abs(c)>o+a||Math.abs(h)>r+o+a||n.has(l))continue;let u=dr(i),f=Math.cos(u),d=Math.sin(u);Math.abs(c)>o*Math.abs(f)+a*Math.abs(d)||Math.abs(h*f-c*d)>a+r*Math.abs(f)||Math.abs(c*f+h*d)>o+r*Math.abs(d)||n.set(l,{time:e,speed:i.v,side:i.side})}}function k_(){let i=new Me(_o,ch,3,4),{position:t,uv:e}=i.attributes,n=He(836);for(let o=0;o<t.count;o++)o%4!==0&&o%4!==3&&t.setX(o,t.getX(o)+(n()-.5)*.29),o>=4&&o<16&&t.setY(o,t.getY(o)+(n()-.5)*.28),e.setXY(o,.5+t.getX(o)/_o,.5+t.getY(o)/ch);let s=[];for(let o=0;o<i.index.count;o+=3){let a=[],l=[];for(let u=0;u<3;u++){let f=i.index.getX(o+u);a.push(new U().fromBufferAttribute(t,f)),l.push(e.getX(f),e.getY(f))}let c=a[0].clone().add(a[1]).add(a[2]).divideScalar(3),h=new we().setFromPoints(a.map(u=>u.sub(c)));h.setAttribute("uv",new he(l,2)),s.push({geo:h,center:c.setY(c.y+1.46)})}let r=new yn(.12,.25,.12);for(let o=0;o<3;o++)s.push({geo:r,center:new U(0,.125+.25*o,-.1),post:!0});return s}function Sp(i){let t=k_(),e=new Map,n=new U,s=hh.map((r,o)=>{let a=i(r.s),{x:l,number:c}=r,h=B(a,7435897,l,.375,-.1,.12,.75,.12),u=e.get(c)?.clone();u?a.add(u):(u=pe(a,String(c),"#111318","#fffdf1",l,1.46,0,_o,ch),u.material.side=De,e.set(c,u)),u.position.x=l;let f;return(d,p)=>{let x=d.brokenMarkers?.get(r);u.visible=h.visible=!x;let m=x?d.time-x.time:1/0;if(m>1.8){f&&(f.visible=!1);return}if(!f){f=new ce,a.add(f),f.position.x=l;let _=He(o+784);for(let M of t){let S=new Qe(M.geo,M.post?h.material:u.material);S.userData={part:M,dx:M.center.x*6+_()*9-4.5,up:2+_()*6,forward:.48+_()*.65,spin:new U(_()-.5,_()-.5,_()-.5).multiplyScalar(31)},f.add(S)}}f.visible=!0,f.worldToLocal(n.copy(p.position));let g=(1-Math.exp(-2*m))/2,y=Math.min(1,(1.8-m)*3);for(let _ of f.children){let{part:M,dx:S,up:A,forward:b,spin:w}=_.userData,v=M.center,T=A*Math.min(1,.45+x.speed/50),R=Math.sqrt(T*T+19.62*v.y),L=m-(T+R)/9.81,D=L<0?v.y+T*m-4.905*m*m:L*(R*.34-4.905*L);_.position.set((S+x.side*.6)*g+v.x,Math.max(.05,D),v.z-(3+x.speed*b)*g),_.rotation.set(w.x*m,w.y*m,w.z*m),_.scale.setScalar(y*ws.smoothstep(_.position.distanceTo(n),.7,2.8))}}});return(r,o)=>{for(let a of s)a(r,o)}}var Hn=-106,ff=16.35,df=4.2,V_=22.352;function Tp(i,t){let e=i.player;if(i.inPit||e.crash>0||t<-629||t>-480)return;let n=t>=-540&&e.x>ar(e.s)&&e.steer>.35;!i.pitRequested&&!n||(i.inPit=!0,i.pitRequested=!1,i.entryX=e.x,i.entryAt=t,i.pitShift=0,i.serviced=!1,i.service=0)}function wp(i,t,e){let n=i.player,s=n.v;t<348&&(n.v=Math.min(n.v,Math.sqrt(V_**2+Math.max(0,-398-t)*46)));let r=Hn-t;i.serviced||(n.v=Math.min(n.v,Math.sqrt(20*Math.max(0,r))),r<=n.v*e+.001&&(n.s+=r,n.v=0,i.service+=e,i.service>=df&&(i.serviced=!0,i.service=0,n.wear=0,n.damage=0,i.stops++))),n.braking=n.braking||s>n.v||i.service>0;let o=Pe((t-i.entryAt)/(-420-i.entryAt)),a=Pe((t-Hn+43)/39)*Pe((Hn+42-t)/38);i.pitShift=ie(i.pitShift+n.steer*e*Math.min(4,n.v*.24),-3.4,2.6);let l=sp(t)+i.pitShift*Pe((t+399)/46)*Pe((355-t)/46),c=n.x;n.x=ni(i.entryX,ni(l,ff,a),o),n.side=(n.x-c)/e,n.steer*=1-a,t>=533&&(i.inPit=!1)}var G_=[[521,-34,86,13,6],[558,-370,32,23,8],[524,-331,20,12,5,3234627],[22,-81,34,21,7],[-45,-74,21,14,4,9258289],[-218,-165,32,49,7],[-278,-48,37,14,5],[367,-415,27,16,6,4812359],[722,-181,27,14,5],[714,-272,28,19,6],...Array.from({length:8},(i,t)=>[-99-t*11,48,8,11,4,8869698])];function Ap(i,t){let e=He(12321),n=6383218,s=12105390,r=2703442,o=15790061,a=2303530,l=[16119016,3164795,13055521,15963928,3749697,4355444,15263713],c=()=>l[Math.floor(e()*l.length)],h=new Map,u=new Ye;function f(b,w,v,T,R,L,D,N=0){let V=Math.floor(b/190)+":"+Math.floor(v/190);h.has(V)||h.set(V,[]),u.position.set(b,w,v),u.rotation.y=N,u.scale.set(T,R,L),u.updateMatrix(),h.get(V).push([u.matrix.clone(),D])}function d(b,w,v,T,R,L,D){let{p:N,right:V}=de(b,w);f(N.x,N.y+v,N.z,T,R,L,D,Math.atan2(-V.z,V.x))}function p(b,w,v,T,R=27,L=!1){let D=t(b);for(let N of[-1,1]){let V=N*R*.5;B(D,s,V,3,0,2.2,7,8),B(D,s,V+N*3.6,2.68,0,6,7,7.4),B(D,6717753,V+N*8,2.4,0,11,6,10).rotation.z=-N*.4}B(D,n,0,6.66,0,R+7,2.55,8),B(D,o,0,8,0,R+7,.18,8.4);for(let N of[-1,1]){pe(D,w,T,v,0,6.67,N*4.03,R+6.98,2.58).rotation.y=N===1?0:Math.PI,B(D,n,0,8.9,3.6*N,R+7,.11,.1);for(let V=-R/2;V<R/2;V+=3)B(D,n,V,8.5,3.6*N,.1,.9,.1)}if(L){B(D,16300580,-1,10.74,0,16,3.52,2.65),pe(D,"SARGENTO","#fff0a8","#291710",-1,10.7,1.36,10,2.5),B(D,15381287,8.6,10,0,3.12,3,2.65),B(D,r,9.14,10.64,0,2.11,1.16,2.72);for(let N of[-7.9,-6.6,5.6,6.8,9.52])Nt(D,a,[N,8.68,-1.3],[N,8.68,1.3],.65)}Gt(D)}p(1530,"WE\u2019RE REAL CHEESE PEOPLE","#251c13","#ffda52",30,!0),p(2594,"C O R V E T T E","#19202a","#ffffff",26),p(3432,"ROAD  AMERICA    /    CAROUSEL","#1d4634","#ffffff",27),p(4145,"M I S S I O N","#af2220","#fff3dc",30);let x=t(Ae-292);for(let b of[-12,fn+.22,24])B(x,s,b,3,0,b===fn+.22?.42:1.8,7,6);B(x,n,6,6.82,0,39,2.47,6),B(x,o,6,8.12,0,40,.17,6.1);for(let b of[-1,1])pe(x,"ROAD AMERICA","#191b20","#ffffff",-2.3,6.82,3.02*b,20,2.48).rotation.y=b===1?0:Math.PI,pe(x,"RA   /   ELKHART LAKE","#fff","#151619",16,6.82,3.02*b,16.5,2.48).rotation.y=b===1?0:Math.PI;Gt(x);let m=t(-28);B(m,s,-23,5,0,13,11,59);for(let b=0;b<3;b++){B(m,r,-22,4.5+3.7*b,0,15,2.7,61),B(m,14802648,-22,6+3.7*b,0,16,.73,62);for(let w=-29;w<31;w+=4)B(m,n,-14.44,4.5+3.7*b,w,.25,2.7,.16)}B(m,11777459,-22,14,0,17,.53,63),pe(m,"ROAD AMERICA","#fafafa","#26262b",-22,9.2,31.14,14,2.4),Gt(m);let g=t(0);for(let b of[-1.5,1.5])B(g,a,-13,4,b,.56,8,.52),Nt(g,n,[-13,2.3,b],[-6.5,6.25,b],.2);B(g,o,-9.4,6.6,0,10,1.53,4),pe(g,"ROAD AMERICA","#222","#eee",-9.4,6.6,2.02,10,1.53),B(g,n,-9.4,8.26,0,10,.08,4.1);for(let b=0;b<=6;b++)B(g,n,-14+b*1.54,7.8,1.99,.082,1,.092);Gt(g);for(let b=-202;b<=265;b+=12){let w=b===Hn?16740352:c();if(b!==Hn)for(let v=0;v<3;v++){let T=b-2+v*1.8,R=19.35+e()*.3;for(let L of[-1,1])d(T+L*.13,R,.43,.21,.78,.18,w),d(T+L*.13,R-.062,.09,.33,.18,.205,a),d(T+L*.31,R-.04,1.2,.19,.48,.14,w),d(T+L*.31,R-.16,.99,.26,.16,.14,a);d(T,R,1.13,.33,.69,.49,w),d(T,R,1.31,.346,.066,.505,o),d(T,R,1.656,.31,.35,.307,a),d(T,R-.155,1.666,.037,.108,.28,r)}if(b===Hn){let v=t(b),T=pe(v,"81   /   PIASTRI","#151515","#ff7800",19.14,3.02,0,7.6,.53);T.rotation.y=-Math.PI/2,i.userData.pitBoard=T.material.map;for(let R of[-1,1])B(v,16741888,16,.032,R*3.17,5.7,.025,.14)}d(b,19.42,.015,2.18,.015,8.47,4737358),d(b,23,1.38,4.2,2.82,9.7,a),d(b,22,2.98,5.6,.32,10.46,w),d(b,22.4,1.86,3.55,1.32,8.86,r),d(b,20.51,2.59,.08,.34,9.1,w),d(b+4,20.5,2.16,.1,4.42,.1,n),d(b+4,19.84,4.22,1.58,.61,.18,w);for(let v of[-1,1]){let T=t(b+4*v);for(let R=0;R<3;R++)Nt(T,a,[18.71,R*.295,0],[18.71,R*.295+.28,0],.37),Nt(T,n,[18.71,R*.295+.28,0],[18.71,R*.295+.29,0],.208);Gt(T)}}for(let b of[-397,346]){let w=t(b);B(w,16222481,fn+.22,.59,0,.74,1.18,2.5),B(w,n,20.8,1.9,0,.22,3.8,.22),pe(w,b<0?"PIT IN    50":"PIT OUT","#fff","#00653b",20.8,3.24,.2,4.4,1.38),Gt(w)}let y=t(-541);B(y,n,10.7,1,0,.16,2,.16),pe(y,"PIT  \u2197","#fff","#167040",10.7,1.97,.15,3.75,1.42),Gt(y);for(let b=-175;b<220;b+=24)d(b,28,5.38,.16,11,.16,n),d(b,28,11,.94,.51,1.05,o);function _(b,w,v,T,R,L=n){let D=Gn(b,w);f(b,D+R/2-1,w,v,R+2,T,s),f(b,D+R-.99,w,v+.12,1.2,T+.16,r),f(b,D+R,w,v+1,.58,T+1,L);for(let N=0;N<v-5;N+=9)f(b-v/2+N+4,D+1.47,w+T*.5,5.8,3.2,.22,n)}for(let b of G_)_(...b);function M(b,w,v){let T=Gn(b,w);for(let R of[-2.4,2.4])for(let L of[-2.4,2.4])f(b+R,T+1.02,w+L,.09,3.35,.09,n);for(let R=0;R<5;R++)f(b,T+2.65+R*.23,w,5.45-R,.24,5.45-R,v);f(b,T+.46,w,1.6,.18,3,n)}for(let[b,w,v,T]of[[70,-1,34,8],[660,1,44,7],[1150,-1,65,6],[2354,1,83,3],[2440,1,49,7],[3320,1,61,6],[5770,-1,64,7]])for(let R=0;R<T;R++){let L=de(b+10*R,w*(v+e()*3)).p;M(L.x,L.z,e()>.42?o:c())}for(let[b,w,v]of[[2405,-1,7],[2410,1,31],[604,1,7],[220,-1,17]])for(let T=0;T<160;T++){let R=b+e()*95,{p:L}=de(R,w*(Mn(R,w)+v+e()*15)),D=Gn(L.x,L.z),N=c();for(let V of[-1,1])f(L.x+.123*V,D+.355,L.z,.17,.71,.24,4278617);f(L.x,D+1.054,L.z,.526,.742,.331,N),f(L.x,D+1.55,L.z,.265,.29,.27,12883829),f(L.x,D+1.708,L.z,.29,.094,.32,N)}for(let[b,w,v]of[[-290,-34,78],[-176,-118,58],[-236,-167,26],[166,-71,19],[479,-73,20],[-291,72,44],[154,78,37]])for(let T=0;T<v;T++){if(e()<.33)continue;let R=b+3.57*T,L=w+e(),D=Gn(R,L),N=c();f(R,D+.5,L,1.94,1.04,4.62,N),f(R,D+1.21,L,1.81,.53,2.64,r),f(R,D+1.52,L,1.8,.1,2.45,N)}function S(b,w,v=o){let T=Gn(b,w);f(b,T+1.32,w,3.25,3,9,v),f(b,T+1.94,w,3.33,.86,8.79,r),f(b,T+2.98,w,2,.45,2.2,12172472),f(b+2.86,T+2.35,w,2.9,.18,6.35,c())}for(let b=-288;b<186;b+=10)for(let w of[-110,-87,-54])b>-66&&b<49||b<-249&&w===-54||e()<.22||S(b,w,e()<.6?o:c());for(let[b,w,v,T]of[[100,-1,40,13],[610,1,62,10],[1220,-1,56,9],[1420,-1,36,12],[1860,-1,31,13],[2970,1,63,8],[3330,1,78,7],[5870,-1,75,5]])for(let R=0;R<T;R++){let L=de(b+R*13,w*v).p;S(L.x,L.z)}function A(b,w,v,T,R=8,L=!1){for(let D=0;D<v;D++){let N=b+(D-(v-1)/2)*23,V=Mn(N,w)+R,O=de(N,w*V),F=Math.atan2(-O.right.z,O.right.x),k=Gn(O.p.x,O.p.z);for(let Y=0;Y<T;Y++){let it=O.p.clone().addScaledVector(O.right,w*Y*.91),ot=Math.max(k+Y*.54,Gn(it.x,it.z)+Y*.25)+.55;f(it.x,ot-.12,it.z,.94,.27,21.4,L?12036504:12830406,F);for(let ut=-10;ut<=10;ut+=2.5)f(it.x+ut*O.dir.x,ot/2+k/2-1,it.z+ut*O.dir.z,.2,ot-k+2,.16,n,F);for(let ut=-10;ut<10;ut+=.65)if(e()<.73){let At=it.x+O.dir.x*ut,Ot=it.z+O.dir.z*ut;f(At,ot+.34,Ot,.38,.69,.43,c(),F),f(At,ot+.794,Ot,.24,.24,.23,e()<.6?12552553:8805446,F)}}}}A(103,-1,5,7,5),A(229,-1,4,6,6),A(641,-1,2,8,9),A(726,1,2,5,7),A(1112,-1,2,6),A(2279,1,3,10,6),A(2360,1,3,11,9),A(2490,1,4,6,14,!0),A(2884,-1,2,6,7),A(3520,1,2,5,5),A(5127,1,2,7,7,!0),A(5250,1,2,7,6,!0);for(let[b,w]of[[675,-1],[1170,-1],[2352,1],[2488,1],[2930,1],[5184,-1]]){let v=de(b,w*(Mn(b,w)+15)).p,T=new ce;T.position.set(v.x,Gn(v.x,v.z),v.z),i.add(T);let R=de(b-62).p;T.rotation.y=Math.atan2(R.x-v.x,R.z-v.z),B(T,n,0,3,0,.73,14,.73),B(T,a,0,9.9,0,10,6,.5),pe(T,"RA","#fff","#263846",0,9.9,.26,9.5,5.52),Gt(T)}for(let b of h.values()){let w=new _i(new yn,new ti,b.length);b.forEach(([v,T],R)=>{w.setMatrixAt(R,v),w.setColorAt(R,new Qt(T))}),i.add(w)}}function H_(){let i=He(712);function t(n){let s=Bt(512,512,(r,o,a)=>{let l=r.createImageData(o,a);for(let c=0;c<o*a;c++){let h=c%o/o,u=(c/o|0)/a,f=i()*17+i()*17-17;n?f+=(h<.5?8:0)+Math.sin(u*80+h*40)*3:f+=10*Math.abs(2*h-1)+Math.sin(h*84)*1.5-14*(Math.exp(-((h-.36)**2)/.002)+Math.exp(-((h-.64)**2)/.002));let d=n?[127,148,67]:[98,98,101];l.data.set([...d.map(p=>p+f),255],c*4)}if(r.putImageData(l,0,0),!n)for(let c=0;c<2200;c++)r.fillStyle="rgba(10,11,13,"+i()*.12+")",r.fillRect(i()*512,i()*512,i()*2,i()*45)});return s.wrapT=s.wrapS=_n,new ti({map:s,side:De})}let e=Bt(128,128,(n,s,r)=>{n.strokeStyle="#46474b",n.lineWidth=1.2,n.beginPath();for(let o=-128;o<=256;o+=16)n.moveTo(o,0),n.lineTo(o+128,128),n.moveTo(o,0),n.lineTo(o-128,128);n.stroke(),n.fillStyle="#646569",n.fillRect(0,0,4,r),n.fillRect(0,0,s,3)});return e.wrapT=e.wrapS=_n,{grass:t(!0),road:t(!1),fence:new Vt({map:e,side:De,transparent:!0,opacity:.69,depthWrite:!1})}}function W_(i){let t=He(i);return Bt(384,512,(e,n,s)=>{let r=["#20352a","#26452b","#325830","#416635","#547837","#708f3e","#819e45","#a7b951"];function o(l,c,h,u){e.fillStyle=u,e.beginPath(),e.arc(l,c,h,0,Math.PI*2),e.fill()}e.fillStyle="#473b2b",e.fillRect(184,180,16,332);let a=[];for(let l=0;l<250;l++){let c=t()*6.28,h=Math.sqrt(t()),u=192+Math.sin(c)*h*134,f=202+Math.cos(c)*h*148;a.push({x:u,y:f}),e.strokeStyle="#332e24",e.lineWidth=4,e.beginPath(),e.moveTo(192,240+t()*155),e.lineTo(u,f),e.stroke()}a.sort((l,c)=>c.y-l.y);for(let{x:l,y:c}of a){let h=(1-c/400)*3+l/170+t()*2;for(let u=0;u<105;u++){let f=t()*6.28,d=t()*39,p=Math.sin(f)*d,x=r[ie(Math.floor(h-p/17+t()*2-2.5),0,7)];o(l+Math.cos(f)*d,c+p,1.3+t()*5,x)}}})}function pf(i,t,e=Gn){let n=[[],[],[]];for(let{x:s,z:r,h:o,tint:a}of t){let l=new U(s,e(s,r)+o*.5-.55,r);n[Math.floor(o*13)%3].push({p:l,h:o,tint:a})}n.forEach((s,r)=>{let o=new Vt({map:W_(409+r),alphaTest:.38,side:De});o.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <project_vertex>",`
       vec3 center = instanceMatrix[3].xyz;
       vec3 side = vec3(viewMatrix[0].x, 0., viewMatrix[2].x);
       vec3 pos = center + side * position.x * instanceMatrix[0].x +
         mix(vec3(0.,1.,0.), vec3(viewMatrix[0].y,viewMatrix[1].y,viewMatrix[2].y),
           smoothstep(.26,.86,viewMatrix[1].z)) * position.y * instanceMatrix[1].y;
       vec4 mvPosition = viewMatrix * vec4(pos,1.);
       gl_Position = projectionMatrix * mvPosition;
     `)};let a=new _i(new Me,o,s.length);s.forEach(({p:l,h:c,tint:h},u)=>{a.setMatrixAt(u,new Ie().makeScale(c*.79,c,1).setPosition(l)),a.setColorAt(u,new Qt(h,h,h))}),i.add(a)})}function X_(i){let{road:t,grass:e,fence:n}=H_(),s=m=>new ti({color:m,side:De}),r=s(16775403),o=s(14166814),a=s(16761895),l=s(12303034),c=s(7501688),h=s(12821115),u=3240,f=Ae/u,d=[Ae-292,1530,2594,3432,4145],p=Bt(512,512,(m,g,y)=>{let _=He(662);m.fillStyle="white",m.fillRect(0,0,g,y);for(let M=0;M<80;M++){let S=_()*512,A=_()*512;for(let b=0;b<180;b++){let w=_()*6.28,v=_()*44,T=S+Math.cos(w)*v,R=A+Math.sin(w)*v;m.fillStyle="rgba(70,85,116,.26)",m.beginPath(),m.arc(T,R,2+_()*6,0,6.29),m.fill()}}});p.wrapS=p.wrapT=_n;for(let m of[t,e,r,o,a,l,c,h])m.vertexColors=!0,m.onBeforeCompile=g=>{g.uniforms.dapple={value:p},g.vertexShader=`varying vec2 groundPos;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 groundPos=position.xz;`),g.fragmentShader=`varying vec2 groundPos; uniform sampler2D dapple;
`+g.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 d = texture2D(dapple,groundPos*.014).rgb;
      float scale = smoothstep(.2,.8,sin(groundPos.x*.032)+cos(groundPos.y*.071));
      diffuseColor.rgb *= mix(vec3(1.),d,scale*.42);`)};let x=m=>d.some(g=>Math.abs(m-g-3)<3.8)?.52:1;for(let m=0;m<u;m+=81){let g=new Map;for(let y=m;y<m+81;y++){let w=function(F,k,Y,it,ot,ut=12,At=1,Ot=k,Zt=it){g.has(F)||g.set(F,{p:[],tex:[],idx:[],rgb:[]});let{p:nt,tex:rt,idx:Et,rgb:jt}=g.get(F),Rt=nt.length/3;for(let[te,ke,P]of[[M,k,Y],[M,it,ot],[S,Ot,Y],[S,Zt,ot]]){let q=(te===M?A:b)*(F===l&&y%3===0?.91:1);jt.push(q,q,q);let et=te.p.x+te.right.x*ke,W=te.p.z+te.right.z*ke;nt.push(et,te.p.y+P,W)}rt.push(0,_/ut,At,_/ut,0,(_+f)/ut,At,(_+f)/ut),Et.push(Rt,Rt+1,Rt+2,Rt+1,Rt+3,Rt+2)},_=y*f,M=de(_),S=de((y+1)*f),A=x(_),b=x(_+f),v=Vn(_),T=Ba(v),R=hf(v),L=y%4<2?o:a,D=ii(_),N=ii(_+f),V=ar(_),O=ar(_+f);if(w(t,-D,0,D,0,12,1,-N,N),T){let F=cs(v),k=cs(v+f);if(w(t,D-.02,.002,F,.002,12,1,N-.02,k),w(r,F-.26,.025,F-.08,.025,12,1,k-.26,k-.08),v>-451&&v<-397){let Y=fn-.6+Math.min(3.5,(v+451)*.06);w(e,D,.018,Y,.018,12,1,N,Y+f*.06)}if(R&&(w(l,fn,0,fn,1.05),w(l,fn+.44,0,fn+.44,1.05),w(r,fn,1.05,fn+.44,1.05),w(r,9,.027,9.14,.027),w(r,16,.025,16.16,.025),v>-210&&v<275&&y%6===0)){let Y=g.get(r);w(r,16,.024,20.45,.024);for(let it=Y.p.length-6;it<Y.p.length;it++)Y.p[it]=Y.p[it-6]+(Y.p[it]-Y.p[it-6])*.073}}for(let F of[-1,1]){let k=F*M.k>.004||de(_-64).k*F<-.007&&Math.abs(M.k)<.006;w(F>0&&T&&!R?a:r,(V-.09)*F,.022,(V+.09)*F,.022,12,1,(O-.09)*F,(O+.09)*F),k&&!(T&&F>0)&&w(L,F*D,.044,F*(D+.92),.09,12,1,F*N,F*(N+.92));let Y=T&&F>0,it=Mn(_,F),ot=Mn(_+f,F),ut=F*(Y?cs(v):D-.01),At=F*(Y?cs(v+f):N-.01),Ot=F*(Y?Math.max(it,cs(v)+.26):it),Zt=F*(Y?Math.max(ot,cs(v+f)+.26):ot),nt=!Y&&mo(_,F);nt?(w(t,ut,-.009,F*11,-.01,12,1,At,F*11),w(h,F*11,-.01,Ot,0,12,1,F*11,Zt)):w(e,ut,-.01,Ot,0,14,Math.abs(Ot-ut)/12,At,Zt),w(e,Ot,0,Ot,-1.45,12,1,Zt,Zt),!(Y&&!R)&&(w(l,Ot,-1.06,Ot,1,12,1,Zt,Zt),w(r,Ot,1,Ot+F*.33,1,12,1,Zt,Zt+F*.33),w(l,Ot+F*.33,-.56,Ot+F*.33,1,12,1,Zt+F*.33,Zt+F*.33),w(c,Ot-F*.02,0,Ot-F*.02,.16,12,1,Zt-F*.02,Zt-F*.02),!Y&&(_>1730&&_<2390||_>3080&&_<3320&&F>0||_>5190&&_<5580||_<330&&F<0||nt)&&w(n,Ot,1,Ot,3.7,2.7,1,Zt,Zt))}}for(let[y,{p:_,tex:M,idx:S,rgb:A}]of g){let b=new we;b.setAttribute("position",new he(_,3)),b.setAttribute("color",new he(A,3)),b.setAttribute("uv",new he(M,2)),b.setIndex(S),b.computeVertexNormals(),Ut(i,b,y)}}}function q_(i){i.background=new Qt(14280428),i.fog=new Ys(14280169,.0026),i.add(new $s(16775935,11971993,1.85));let t=new Ks(16772306,2.09);return t.position.set(-100,120,-60),i.add(t),Ut(i,new bi(5500,48,24),new En({side:on,depthWrite:!1,vertexShader:"varying vec3 d;void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d;
   float hash(vec2 p){return fract(sin(dot(p,vec2(41.21,9.21)))*12341.1);}
   float noise(vec2 p){vec2 f=fract(p);f=f*f*(3.-2.*f); vec2 a=floor(p);
   return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+vec2(1,1)),f.x),f.y);}
   void main(){
     vec3 v=normalize(d); float y=max(0.,v.y);
     vec3 c=mix(vec3(.79,.86,.91),vec3(.085,.32,.68),smoothstep(0.,.68,y));
     vec2 p=3.*v.xz/(y+.05);
     float n=noise(p)*.6+noise(2.1*p)*.24+noise(4.3*p)*.11+noise(9.*p)*.05;
     c=mix(c,vec3(1.),smoothstep(.48,.8,n)*smoothstep(.02,.26,y)*.86);
     c+=vec3(1.,.8,.55)*pow(max(0.,dot(v,normalize(vec3(-1.,.42,-.52)))),22.)*.7;
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
   }`}))}function Ep(i){let t=q_(i);pf(i,ap(i)),X_(i);function e(r){let o=new ce;return ur(o,de(r)),i.add(o),o}Ap(i,e),i.userData.updateMarkers=Sp(e);for(let r=0;r<14;r++){let o=wi[r],a=e(o.s-12);B(a,7040613,-Math.sign(de(o.s).k)*9.6,.62,-.1,.1,1.3,.1),pe(a,"T"+o.n,"white","#006345",-Math.sign(de(o.s).k)*9.6,1.42,0,2.12,1.16)}let n=e(0),s=ar(0)/12;for(let r=0;r<3;r++)for(let o=0;o<24;o++)B(n,(r+o)%2?16777215:1579290,(o-11.5)*s,.019,s*r,s,.019,s);for(let r=1;r<=18;r++){let o=r%2?-lr:lr,a=e(-r*8);B(a,16777215,o,.023,-2.9,3,.02,.14);for(let l of[-1,1])B(a,16777215,o+1.44*l,.023,-2.24,.12,.02,1.23);Gt(a)}return Gt(n),t}var Oa=new U;function si(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Oa.copy(t),Oa[n]=0,Oa.normalize();let c=.5*o/(o+a),h=1-Oa.angleTo(i)/l;return Math.sign(Oa[e])===1?h*c:a/(o+a)+c+c*(1-h)}var yo=class i extends yn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,h=new U(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new U,m=.5/o;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[y+0]=si(x,c,"z","y",r,n),d[y+1]=1-si(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[y+0]=1-si(x,c,"z","y",r,n),d[y+1]=1-si(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[y+0]=1-si(x,c,"x","z",r,t),d[y+1]=si(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[y+0]=1-si(x,c,"x","z",r,t),d[y+1]=1-si(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[y+0]=1-si(x,c,"x","y",r,t),d[y+1]=1-si(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[y+0]=si(x,c,"x","y",r,t),d[y+1]=1-si(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var ye=(i,t,e)=>i+(t-i)*e,ee=(i,t)=>Array.from({length:i+1},(e,n)=>t(n/i)),wt=[-1,1];function ue(i,t,e,n=0,s={}){let r=new Sa({color:t,roughness:e,metalness:n,side:De,...s});return r.name=i,r}var pt=ue("Brightwork",15002095,.17,.89),xe=ue("Satin aluminium",13883097,.3,.62),ct=ue("Black ABS",1184793,.48),ft=ue("Rubber",526603,.76),Cs=ue("Piano black",1053465,.18,.25,{clearcoat:1}),Be=ue("Reflector",13884390,.14,.64,{clearcoat:1}),ri=ue("Running lights",14741247,.21,.3,{emissive:12244731}),Wn=ue("Red lens",8979220,.19,.27,{clearcoat:1,emissive:3538945}),pr=ue("Tinted safety glass",4546677,.085,.24,{transparent:!0,opacity:.44,depthWrite:!1,clearcoat:1,clearcoatRoughness:.04});function Ei(i,t,e){let n=He(301),s=Bt(256,256,(r,o,a)=>{let l=r.createImageData(o,a);for(let c=0;c<o*a;c++){let h=208+n()*47;l.data.set([h,h,h,255],4*c)}r.putImageData(l,0,0)});return s.wrapS=s.wrapT=_n,ue(i,t,e,0,{map:s,bumpMap:s,bumpScale:19e-5})}var Oe=Ei("Anthracite leatherette",2631985,.61),oi=Ei("Soft touch dash",3158326,.76);function se(i,t){let e=new ce;return e.name=t,i.add(e),e}function tt(i,t,e,n,s,r,o,a,l){return Ut(i,new yo(r,o,a,2,l),t,e,n,s)}function Kt(i,t,e){let n=new we,s=e[0].length,r=[],o=[];for(let a=0;a<e.length;a++)for(let l=0;l<s;l++){let c=a*s+l;o.push(l/(s-1),a/(e.length-1)),a&&l&&r.push(c-s-1,c-s,c,c,c-1,c-s-1)}return n.setAttribute("position",new he(e.flat(2),3)),n.setAttribute("uv",new he(o,2)),n.setIndex(r),n.computeVertexNormals(),Ut(i,n,t)}function yt(i,t,e,n,s=e.length*2){let r=new vi(e.map(o=>new U(...o)));return Ut(i,new ba(r,s,n,6),t)}function Se(i,t,e,n,s,r,o){return Ut(i,new is(r,o,8,56),t,e,n,s)}function It(i,t,e,n,s,r,o){let a=Ut(i,new yi(r,r,o,48),t,e,n,s);return a.rotation.x=Math.PI/2,a}function ai(i,t,e,n,s,r,o){return Ut(i,new Me(r,o),new Vt({map:t,transparent:!0}),e,n,s)}function hs(i,t,e,n,s,r=0){let o=se(i,"Volkswagen roundel");o.position.set(t,e,n),o.rotation.y=r,It(o,Cs,0,0,0,s,.13*s),Se(o,pt,0,0,.09*s,.93*s,.075*s);for(let a of wt)for(let[l,c,h,u]of[[.45,.79,.045,.08],[.02,-.1,.34,-.8],[.34,-.8,.84,.27]]){let f=tt(o,pt,a*(l+h)*s/2,(c+u)*s/2,.119*s,.13*s,Math.hypot(h-l,u-c)*s,.088*s,.02*s);f.rotation.z=-a*Math.atan2(h-l,u-c)}return o}var Ri=ue("Textured graphite",4540753,.62,.09),Is=Ei("Burgundy vinyl",7610668,.62),vo=ue("Light gray vinyl",11249826,.64),Mo=ue("Slate blue",3163738,.65),bo=ue("Walnut",16777215,.32,.07,{clearcoat:.75,map:Bt(512,128,i=>{let t=He(66);i.fillStyle="#733d22",i.fillRect(0,0,512,128);for(let e=0;e<500;e++){let n=t()*148-10;i.beginPath(),i.moveTo(0,n),i.bezierCurveTo(143,n-9,328,n+17,512,n-2),i.strokeStyle=e%3?"#32160533":"#f4994d42",i.stroke()}})});function Ci(i,t,e,n,s,r,o=!1){let a=o?Math.PI:0;if(t==="atlas")return hs(i,e,n,s,r,a);let l=se(i,"Emblem");if(l.position.set(e,n,s),l.rotation.y=a,l.scale.setScalar(r),t==="prizm"){let c=Bt(320,132,h=>{h.fillStyle="#e2e5ed",h.font="italic bold 128px Arial",h.textAlign="center",h.fillText("Ge",107,111,182),h.strokeStyle=h.fillStyle,h.lineWidth=8,h.beginPath(),h.arc(246,71,45,0,Math.PI*2),h.stroke(),h.lineWidth=4,h.beginPath(),h.ellipse(246,71,20,45,0,0,Math.PI*2),h.stroke(),h.fillRect(203,68,86,6),h.fillRect(208,49,76,4),h.fillRect(208,90,76,4)});Ut(l,new Me(2,.825),new Vt({map:c,transparent:!0}),0,0,.1)}else if(t==="camry"){Yt(l,ft,0,0,0,1,.666,.093);for(let[c,h,u]of[[.944,.61,0],[.32,.56,-.018],[.804,.293,.238]])Se(l,pt,0,u,.097,1,.081).scale.set(c,h,1)}else if(t==="crown"||t==="tempo"){Yt(l,pt,0,0,0,1,.441,.132),Yt(l,468311,0,0,.049,.919,.373,.11);let c=Bt(256,108,h=>{h.font="italic bold 83px Georgia",h.textAlign="center",h.fillStyle="white",h.fillText("Ford",128,83,203)});Ut(l,new Me(1.66,.68),new Vt({map:c,transparent:!0}),0,0,.17)}else{tt(l,pt,0,0,0,2,1.645,.19,.09),tt(l,ft,0,0,.084,1.78,1.45,.094,.045);for(let c of wt)yt(l,pt,[[c*.607,.736,.143],[c*.48,.54,.143],[c*.332,-.016,.143],[c*.443,-.695,.143]],.129);B(l,pt,0,0,.137,.713,.258,.229)}return l}var Y_=ue("Touring tire",1513242,.83),za=ue("Turned steel",8685195,.39,.69);function Rp(i,t,e,n){let{id:s,radius:r,width:o}=n,a=s==="crown",l=s==="atlas",c=se(i,(t<0?"Left":"Right")+(e<0?" front":" rear")),h=s==="prizm",u=h||s==="tempo",f=s==="camry",d=l?.123:u?.091:f?.098:.106,p=o/2-d-.018,x=l?.241:h?.17:u?.178:a||f?.191:.203;c.position.set(t*p,r,e);let m=se(c,"Rim and tire");m.rotation.y=t*Math.PI/2;let g=[[x,-d],[r*.84,-d],[r*.973,-d*.86],[r,-d*.7]];for(let _ of[-.5,-.18,.18,.5])g.push([r,_*d-.004],[r-.007,_*d-.002],[r-.007,_*d+.002],[r,_*d+.004]);g.push([r,d*.7],[r*.98,d*.863],[r*.921,d],[r*.81,d+.005],[x,d],[x,-d]),Ut(m,new Mi(g.map(([_,M])=>new _t(_,M)),64),Y_).rotation.x=Math.PI/2;for(let _ of[.76,.79,.879])Se(m,ft,0,0,d+.004,r*_,.0016);It(m,ft,0,0,0,x,.064),It(m,za,0,0,.041,x*.753,.014);for(let _ of[.53,.64,.72])Se(m,ct,0,0,.049,x*_,.0011);Se(m,xe,0,0,d-.012,x-.01,.014),Se(m,pt,0,0,d+.001,x,.004);let y=a?30:h?16:u?12:f?8:l?5:s==="odyssey"?7:5;u&&(It(m,xe,0,0,d-.009,x-.014,.013),Se(m,pt,0,0,d,.089,.004)),It(m,a?pt:xe,0,0,d-.019,a?.106:.072,.029);for(let _=0;_<y;_++){let M=_*Math.PI*2/y,S=(A,b,w)=>[A*Math.sin(M)+b*Math.cos(M),A*Math.cos(M)-b*Math.sin(M),w];if(u){let[A,b]=S(.128,0,0);if(Yt(m,ct,A,b,d-.002,.019,.026,.006).rotation.z=-M,_%(y/4)===0){let[w,v]=S(.054,0,0);It(m,za,w,v,d,.009,.009)}}else if(a)for(let A of wt)yt(m,pt,[S(.065,0,d),S(.129,A*.024,d-.021),S(.179,A*.039,d-.006)],.003,4);else{for(let w of l?wt:[0])Kt(m,xe,[[.058,.021],[.102,.03],[x*.84,.023],[x-.009,.028]].map(([v,T])=>{let R=w*(v-.043)*.247,L=d+.014*Math.sin(Math.PI*v/x);return[S(v,R-T,L-.036),S(v,R-T,L-.005),S(v,R-T*.75,L),S(v,R+T*.75,L),S(v,R+T,L-.005),S(v,R+T,L-.036)]}));let[A,b]=S(.052,0,0);It(m,ft,A,b,d,.01,.006),It(m,za,A,b,d+.005,.006,.005)}}if(f)for(let _=0;_<5;_++){let M=_*2*Math.PI/5;It(m,za,.052*Math.sin(M),.052*Math.cos(M),d,.008,.011)}return a&&Se(m,pt,0,0,d+.002,.097,.008),Gt(m),Gt(Ci(m,s,0,0,d+.007,a?.061:.032)),tt(i,za,t*(p+.056),r,e+.127,.035,.117,.055,.012),c}var Ps=ue("Amber reflector",16746260,.23,.17,{clearcoat:1});function Z_(i){let t=Bt(1024,512,(e,n,s)=>{e.fillStyle="#fafaf6",e.fillRect(0,0,n,s),e.strokeStyle="#acafb2",e.lineWidth=5,e.beginPath(),e.roundRect(5,5,n-10,s-10,26),e.stroke(),e.textAlign="center",e.fillStyle="#be2229",e.font="bold 78px Arial",e.fillText("WISCONSIN",512,98,484),e.font="bold 48px Arial",e.fillText("America\u2019s Dairyland",512,475),e.fillStyle="#ca302a",e.fillRect(112,69,80,39),e.fillRect(81,52,23,56),e.fill(new Path2D("M104 70 L132 45 L166 45 L201 70 Z M81 52 Q92 28 104 52 Z")),e.fillStyle="white",e.fillRect(143,83,19,25),e.fillStyle="#f2b631",e.beginPath(),e.arc(868,69,30,0,2*Math.PI),e.fill(),e.strokeStyle="#183863",e.lineWidth=5,e.stroke(new Path2D("M794 55 Q807 51 817 63 Q822 49 838 47 M897 77 Q910 71 919 84 Q928 72 942 74")),e.fillStyle="#183863",e.fillRect(41,109,942,6),e.fillRect(41,120,942,3),e.font="bold 281px Arial",e.fillStyle="#101216",e.fillText(i,512,374,936);for(let r of[194,830])for(let o of[28,484])e.fillStyle="#55595e",e.beginPath(),e.arc(r,o,11,0,2*Math.PI),e.fill(),e.fillStyle="#c1c3c5",e.fillRect(r-7,o-2,14,4)});return t.name="Wisconsin "+i,t}function mf(i,t,e,n){tt(i,ft,0,e,n,.352,.185,.021,.01),tt(i,pt,0,e,n+.011,.326,.166,.011,.005);let s=t.plate?Z_(t.plate):Bt(512,256,(r,o,a)=>{r.fillStyle="#f6f6ed",r.fillRect(0,0,o,a),r.textAlign="center",r.fillStyle="#a62d27",r.font="bold 38px Arial",r.fillText("WISCONSIN",256,49),r.fillStyle="#1e2736",r.font="bold 111px Arial",r.fillText("WI \u2022 "+t.year,256,174,472),r.font="bold 25px Arial",r.fillText("America\u2019s Dairyland",256,222)});Ut(i,new Me(.315,.156),new Vt({map:s}),0,e,n+.018)}function Cp(i,t,e,n,{edge:s,span:r,bow:o,belt:a,pillar:l,base:c}){let{id:h,length:u}=t,f=h==="atlas",d=h==="odyssey",p=h==="element",x=h==="crown",m=u/2-.065,g=r(s);for(let y of wt){let _=y>0,M=y*s,S=a(M),A=D=>(m-s)*Math.sqrt(Math.max(0,1-Math.abs(D)**(x?9:d?3.6:5))),b=(D,N,V=0)=>{let O=.059*Math.max(0,Math.min(1,(N-S+.091)/.091))**2+.02*Math.max(0,1-(N-c)/.106);return[D*(g-O+V*.36),N,M+y*(A(D)+V)]},w=(D,N,V,O,F,k)=>Kt(i,D,ee(40,Y=>{let it=ye(N,V,Y);return[b(it,O,k),b(it,F,k)]})),v=ee(60,D=>Math.sin((D-.5)*Math.PI)),T=(D,N)=>[D*(g-.059),S+o(D)-.019*N*N,M+y*N*A(D)];Kt(i,e,v.map(D=>[c,c+.09,c+.18,S-.129,S-.086,S-.035,S].map(N=>b(D,N)))),Kt(i,e,v.map(D=>ee(8,N=>T(D,N)))),Kt(i,e,v.map(D=>[T(D,1),b(D,S)])),w(ft,-.994,.994,c-.012,c+.051,.007);let R=x?.38:c+.134,L=x?pt:p?Ri:e;Kt(i,L,v.map(D=>[[R-.109,.005],[R-.091,.037],[R-.075,.046],[R+.072,.046],[R+.104,.026],[R+.12,.001]].map(([N,V])=>b(D,N,V)))),(x||p)&&w(ct,-.999,.999,R-.031,R+.031,.051),f&&(w(ct,-.986,.986,c+.028,R+.068,.049),w(xe,-.691,.691,c+.035,c+.106,.054));for(let D of wt){let N=ee(20,V=>ye(s,t.base/2+t.radius+.045,V));Kt(i,L,N.map((V,O)=>[[R-.109,.005],[R-.091,.037],[R-.075,.046],[R+.072,.046],[R+.104,.026],[R+.12,.001]].map(([F,k])=>{let Y=Math.min(1,O/5);return[D*(r(V)+k*.36-.02*Math.max(0,1-(F-c)/.106)),F,y*(V+k*(1-Y))]}))),(x||p)&&Kt(i,ct,N.map((V,O)=>[R-.031,R+.031].map(F=>[D*(r(V)+.019),F,y*(V+.051*Math.max(0,1-O/5))]))),f&&Kt(i,ct,N.map((V,O)=>[c+.028,R+.068].map(F=>[D*(r(V)+.019),F,y*(V+.049*Math.max(0,1-O/5))])))}if(h==="prizm"){$_(i,t,n,{face:b,strip:w,rear:_,d:S,l:m,y:R});continue}if(h==="camry"||h==="tempo"){J_(i,t,e,n,{face:b,strip:w,rear:_,d:S,l:m,y:R,w:g});continue}if(_){let D=f?.986:d?.936:x?.748:.835;for(let V of wt){if(p){let O=F=>{let[k,Y,it]=l(V,!0,F);return[k,Y,it+.027]};for(let[F,k,Y]of[[-.14,.95,ft],[-.127,.275,n],[.28,.433,Be],[.44,.94,n]])yt(i,Y,ee(12,it=>{let[ot,ut,At]=O(ye(F,k,it));return[ot,ut,At+(Y===ft?0:.025)]}),Y===ft?.083:.073)}else{let O=x?.431:d?.37:.333,F=(k,Y,it,ot,ut,At)=>Kt(i,k,ee(36,Ot=>{let Zt=ye(Y,it,Ot),nt=d?.083*Zt:f?.021*Zt:0;return[ot,ut].map(rt=>b(V*ye(O,1,Zt),D+nt+rt*(d?.235:.19),At))}));if(F(x?pt:ft,0,1,-.57,.557,.015),F(Wn,.014,.984,-.5,.5,.021),F(n,.026,.968,-.402,.421,.025),x){for(let k=1;k<=6;k++)F(pt,k/7-.009,k/7+.009,-.493,.497,.029);F(Be,.02,.137,-.412,.416,.031)}else{F(Be,.041,.565,d?.025:-.253,d?.383:-.086,.03),F(ft,.501,.511,-.51,.512,.034);for(let k of[0,1,2])F(Wn,.592,.959,-.33+.23*k,-.271+.23*k,.031)}}x||w(Wn,V*.689,V*.884,R+.084,R+.119,.046),f&&tt(i,pt,V*.706,R,m-.018,.233,.081,.138,.035),f&&tt(i,ft,V*.706,R,m+.039,.202,.063,.041,.02),V<0&&!f&&(It(i,pt,V*.597,c,m-.048,.042,.162),It(i,ft,V*.597,c,m+.035,.035,.005))}x||w(p?Ri:pt,-.748,.748,D-.101,D-.063,.034),p&&w(ft,-.946,.946,.675,.689,.023),Ci(i,h,0,D+.019,m+.031,f?.077:x?.052:.058),pe(i,f?"A T L A S":d?"ODYSSEY":x?"LTD CROWN VICTORIA":"ELEMENT","#f2f2f2","transparent",-.485,D-.166,m+.034,x?.362:.219,.032),mf(i,t,D-.228,m+.048)}else{let D=f?.6:d?.418:x?.441:.498,N=f?.851:d?.651:x?.628:.724,V=f?.269:d?.151:x?.263:.203;if(w(ft,-D,D,N-V/2,N+V/2,.011),x){for(let O=-15;O<=15;O++)w(pt,O*.027-.005,O*.027+.005,N-.127,N+.127,.022);for(let O of wt)w(pt,-D,D,N+O*.131-.01,N+O*.131+.01,.029),w(pt,O*D-.014,O*D+.014,N-.14,N+.14,.03);yt(i,pt,[[0,S,-m+.093],[0,S+.106,-m+.093]],.009),Se(i,pt,0,S+.107,-m+.093,.027,.004)}else{for(let F=-4;F<=4;F++)w(ct,-D,D,N+F*V/10-.005,N+F*V/10+.005,.017);let O=f?[-.116,-.009,.107]:d?[.054]:[-.088,.092];for(let F of O)w(p?Ri:pt,-D,D,N+F-.017,N+F+.017,.027);w(ft,-.798,.798,R-.049,R+.071,.056);for(let F=-1;F<=1;F++)w(ct,-.593,.593,R+F*.033,R+F*.033+.008,.06);for(let F of wt){w(p?Ri:e,F*.538,F*.622,R-.053,R+.076,.061);let k=se(i,"Lower lamp");k.position.set(...b(F*.714,R+.013,.064)),k.rotation.y=Math.PI-F*.254,f?tt(k,Be,0,0,0,.141,.043,.018,.009):(It(k,Be,0,0,0,.042,.015),Se(k,pt,0,0,.009,.045,.006))}}Ci(i,h,0,N,-m-.039,f?.103:x?.058:.074,!0);for(let O of wt){let F=f?.981:d?.746:x?.739:.848,k=f?.769:d?.574:x?.548:.615,Y=(ot,ut,At)=>b(O*ye(D,1,ot),ye(k,F,ut)+(d?.067:f?.028:0)*ot,At),it=(ot,ut,At,Ot,Zt,nt)=>Kt(i,ot,ee(36,rt=>[Ot,Zt].map(Et=>Y(ye(ut,At,rt),Et,nt))));it(ft,0,1,-.047,1.037,.014),it(Be,.012,.995,0,1,.019),it(ct,.043,.87,.106,.897,.022);for(let ot of[.243,.638]){let ut=se(i,"Headlamp");if(ut.position.set(...Y(ot,.507,.029)),ut.rotation.y=Math.PI-O*(x?.049:ot<.5?.084:.311),x||f){let At=(1-D)*g*.359;if(tt(ut,pt,0,0,0,At,.145,.028,.013),tt(ut,x?Be:ct,0,0,.013,At-.017,.127,.014,.007),x)for(let Ot=-6;Ot<=6;Ot++)B(ut,Ot%2?xe:Be,Ot*At/15,0,.022,.005,.114,.004);else{It(ut,Be,0,0,.024,.052,.016),It(ut,ct,0,0,.032,.038,.008),It(ut,ri,0,0,.039,.022,.007);for(let Ot of wt)B(ut,ri,Ot*(At-.026)/2,-.017,.036,.008,.096,.006);B(ut,ri,0,-.063,.036,At-.018,.008,.006)}}else{let At=p?.082:.067;It(ut,Be,0,0,0,At,.018),Se(ut,pt,0,0,.013,At,.006),It(ut,xe,0,0,.013,At*.69,.009),It(ut,ri,0,0,.021,At*.43,.008)}}it(Ps,.858,.996,.073,.897,.032),it(f?ri:pt,.016,.87,.021,.095,.033),p&&it(Ps,.034,.86,.793,.944,.034)}}}}function J_(i,t,e,n,{face:s,strip:r,rear:o,d:a,l,y:c,w:h}){let u=t.id==="tempo",f=(m,g,y,_,M,S,A)=>{Kt(i,g,ee(32,b=>{let w=ye(y,_,b),v=(u?.019:o?.026:.065)*w*w;return[s(m*w,M+v,A),s(m*w,S+v,A)]}))};if(u&&r(ct,-.993,.993,.389,.433,.021),!o){let m=u?.434:.393,g=a-.098,y=u?.037:.061;r(ft,-m,m,g-y,g+y,.019);for(let _=-1;_<=1;_++)r(u?ct:xe,-m,m,g+_*y*.56-.004,g+_*y*.56+.004,.023);if(!u)for(let _ of wt)r(pt,-m,m,g+_*y-.005,g+_*y+.005,.021);Ci(i,t.id,0,g,-l-.033,u?.061:.067,!0),r(ft,-.65,.65,c-.044,c+.061,.052);for(let _ of[-.023,.004,.031])r(ct,-.641,.641,c+_,c+_+.008,.058);for(let _ of wt){let M=g-(u?.079:.093),S=g+.06;f(_,ft,m,1,M-.008,S+.006,.013),f(_,Be,m+.007,.996,M,S,.019);for(let A of[m+.113,m+.329]){let b=se(i,"Halogen reflector");b.position.set(...s(A*_,g+(u?.008:.063)*A*A-.016,.023)),b.rotation.y=Math.PI-_*(A<.65?.086:u?.239:.403);let w=h*.194;tt(b,xe,0,0,0,w,.109,.024,.011),It(b,Be,0,0,.013,.049,.009),It(b,ri,0,0,.019,.022,.006);for(let v=-5;v<=5;v++)B(b,Be,v*w/12,0,.023,.003,.092,.003)}f(_,Ps,u?.855:.921,.995,M+.007,S-.009,.027),u?(f(_,ri,m,.854,M,M+.02,.031),r(Ps,_*.69,_*.896,c-.013,c+.031,.057)):(f(_,pt,m,.921,S-.011,S,.028),r(ct,_*.68,_*.816,c-.035,c+.052,.055),r(Be,_*.701,_*.797,c-.018,c+.034,.06))}return}let d=a-(u?.13:.144),p=u?.413:.391;r(u?ct:Wn,-p,p,d-.073,d+.061,.013),r(Wn,-p,p,d-.017,d+.046,.017),u||r(pt,-.477,.477,d-.089,d-.08,.019);for(let m of wt){f(m,ft,p,1,d-.094,d+.084,.014),f(m,Wn,p+.004,.996,d-.085,d+.078,.019),f(m,n,p+.026,.971,d-.072,d+.05,.025),f(m,u?Ps:Be,u?.803:p+.029,u?.989:.644,d-.067,d-.012,.029),u&&f(m,Be,p+.011,.527,d-.061,d+.025,.03);for(let g of[-.048,-.024,0,.024,.048])f(m,Wn,u?.537:.642,.986,d+g,d+g+.004,.032);f(m,ft,.627,.635,d-.088,d+.082,.034),yt(i,ft,[s(m*.63,a-.038,.007),s(m*.632,d-.081,.008),s(m*.567,d-.13,.007),s(m*.533,d-.296,.008),s(m*.401,d-.31,.008),s(0,d-.314,.008)],.003)}let x=u?.252:0;Ci(i,t.id,x,d+.002,l+.034,u?.066:.064),pe(i,u?"TEMPO GL":"CAMRY","#f5f5f5","transparent",-.487,d-.147,l+.031,.167,.031),mf(i,t,d-.205,l+.047),It(i,pt,-.478,.158,l-.031,.038,.109),It(i,ft,-.478,.158,l+.026,.031,.007)}function $_(i,t,e,{face:n,strip:s,rear:r,d:o,l:a,y:l}){if(s(ct,-.998,.998,.379,.41,.033),!r){let h=o-.087;s(ft,-.361,.361,h-.047,h+.049,.015);for(let u of[-.026,0,.026])s(ct,-.36,.36,h+u,h+u+.008,.022);Ci(i,t.id,0,h,-a-.029,.062,!0),s(ft,-.577,.577,l-.05,l+.046,.051);for(let u of[-.031,-.004,.023])s(ct,-.574,.574,l+u,l+u+.008,.057);for(let u of wt){let f=(d,p,x,m,g,y)=>s(d,u*p,u*x,h+m,h+g,y);f(ct,.361,.997,-.078,.064,.014),f(Be,.372,.865,-.067,.055,.02),f(Ps,.87,.992,-.064,.053,.021);for(let d of[.48,.719]){let p=se(i,"Halogen reflector");p.position.set(...n(u*d,h-.006,.024)),p.rotation.y=Math.PI-u*(d<.6?.037:.19),It(p,pt,0,0,0,.052,.011),It(p,ri,0,0,.008,.026,.005)}for(let d=0;d<24;d++)f(Be,.38+d*.02,.384+d*.02,-.061,.05,.038);s(ft,u*.655,u*.916,l-.036,l+.038,.052),s(Ps,u*.667,u*.907,l-.026,l+.029,.057)}return}let c=o-.128;s(ct,-.994,.994,c-.087,c+.077,.012);for(let h of wt){s(e,h*.409,h*.987,c-.078,c+.068,.02),s(Ps,h*.69,h*.986,c+.005,c+.067,.025),s(Be,h*.416,h*.565,c-.073,c-.018,.026);for(let u=-3;u<=3;u++)s(ft,h*.406,h*.989,c+u*.02,c+u*.02+.002,.029);yt(i,ft,[n(h*.664,o-.014,.007),n(h*.664,c-.091,.031),n(h*.567,c-.287,.009),n(0,c-.29,.009)],.003)}Ci(i,t.id,-.236,c,a+.023,.064),pe(i,"P R I Z M","#ededee","transparent",.17,c,a+.024,.204,.035),mf(i,t,c-.19,a+.016),It(i,pt,-.47,.153,a-.027,.032,.093),It(i,ft,-.47,.153,a+.021,.027,.005)}var K_=new Vt({color:16449535}),j_=new Vt({color:16724e3}),gf=i=>Math.PI*(.737+1.526*i);function Q_(i){return Bt(768,768,(t,e,n)=>{t.translate(e/2,n/2);let s=t.createRadialGradient(0,0,10,0,0,380);s.addColorStop(0,"#2d3137"),s.addColorStop(.7,"#171b21"),s.addColorStop(1,"#030609"),t.fillStyle=s,t.fillRect(-384,-384,e,n),t.textAlign="center",t.textBaseline="middle";for(let r=0;r<=40;r++){let o=gf(r/40),a=r%5===0;t.fillStyle=i&&r>=32?"#ff3724":"#fcfcff",t.save(),t.rotate(o),t.fillRect(a?300:332,-5,a?56:23,a?13:7),t.restore(),a&&(t.font="bold 60px Arial",t.fillText(r/5*(i?1:20),244*Math.cos(o),244*Math.sin(o)))}t.fillStyle="#e1e4ea",t.font="bold 31px Arial",t.fillText(i?"1/min x1000":"mph",0,-113),t.translate(0,209),t.fillStyle="#111418",t.beginPath(),t.arc(0,0,132,0,Math.PI*2),t.fill(),t.lineWidth=5,t.strokeStyle="#777f89",t.stroke();for(let r=0;r<=8;r++)t.save(),t.rotate(Math.PI*(1+r/8)),t.fillStyle=r===0&&!i?"#f32212":"#eee",t.fillRect(88,-3,25,6),t.restore();t.font="bold 27px Arial",t.fillText(i?"\xB0F":"FUEL",0,55),t.rotate(i?-1.57:-.72),t.fillStyle="#ff2812",t.fillRect(-9,-5,111,10)})}function uh(i,t="PASSAT"){let e=se(i,"Instruments");e.position.set(0,-.271,-.755),tt(e,ct,0,0,-.023,.409,.204,.041,.02);let n=wt.map(o=>{let a=o*.112;It(e,ft,a,0,0,.081,.021),Se(e,pt,a,0,.014,.077,.003),Ut(e,new Fi(.074,64),new Vt({map:Q_(o<0)}),a,0,.013);let l=se(e,"Needle");l.position.set(a,0,.016);let c=B(l,j_,.029,0,0,.078,.003,.002);return c.name=o<0?"Tachometer":"Speedometer",It(e,xe,a,0,.018,.013,.005),It(e,ft,a,0,.022,.01,.004),l}),s=Bt(320,448,()=>{});ai(e,s,0,0,.014,.074,.104),Gt(e);let r="";return(o,a,l)=>{if(n[0].rotation.z=-gf((.8+5.7*l)/8),n[1].rotation.z=-gf(Math.min(1,a/160)),r===o+" "+a)return;r=o+" "+a;let c=s.image.getContext("2d");c.fillStyle="#0c1016",c.fillRect(0,0,320,448),c.textAlign="center",c.fillStyle="#f3f6ff",c.font="bold 46px Arial",c.fillText("D"+o,160,57);for(let h of[80,353])c.fillRect(13,h,294,4);c.font="bold 116px Arial",c.fillText(a,160,233),c.font="bold 43px Arial",c.fillText("mph",160,303),c.font="34px Arial",c.fillText(t,160,412),s.needsUpdate=!0}}function fh(i){let t=se(i,"Steering column");t.position.set(0,-.306,-.568),t.rotation.x=-.235;let e=se(t,"Steering wheel");It(t,ct,0,-.022,-.097,.038,.133),Se(e,Oe,0,0,0,.18,.019),Se(e,ct,0,0,.01,.165,.0015);for(let s of wt){Yt(e,Oe,s*.163,.044,.002,.021,.037,.02);let r=tt(e,Oe,s*.12,.005,0,.109,.065,.045,.021);r.rotation.z=s*.139;let o=tt(e,Cs,s*.122,.007,.021,.068,.047,.011,.005);o.rotation.z=s*.139;let a=Bt(320,224,l=>{l.fillStyle="#151619",l.fillRect(0,0,320,224),l.textAlign="center",l.font="bold 51px Arial",l.fillStyle="#f6f6fa",l.fillText(s<0?"+":"\u25B2",160,55),l.fillText(s<0?"\u2212":"\u25BC",160,209),l.fillText(s<0?"\u25C0  \u266A  \u25B6":"\u25C0 OK \u25B6",160,131),l.strokeStyle="#696971",l.lineWidth=4,l.strokeRect(98,72,124,76)});ai(e,a,s*.122,.007,.027,.06,.042).rotation.z=s*.139,yt(e,pt,[[s*.165,-.01,.019],[s*.092,-.028,.024],[s*.061,-.072,.022],[s*.027,-.162,.016]],.0045),yt(e,Oe,[[s*.055,-.049,0],[s*.037,-.098,0],[s*.016,-.17,0]],.021),yt(e,xe,[[s*.057,-.059,.019],[s*.037,-.104,.02],[s*.014,-.159,.02]],.007),yt(t,ct,[[s*.064,.009,-.094],[s*.154,.028,-.09],[s*.209,.046,-.072]],.009),tt(t,ct,s*.193,.044,-.077,.062,.022,.027,.01).rotation.z=s*.23;for(let l=0;l<4;l++)B(t,K_,s*(.185+l*.006),.044,-.062,.003,.004,.001)}tt(e,Oe,0,-.007,.009,.18,.127,.05,.025),hs(e,0,.001,.036,.035);let n=Bt(256,48,s=>{s.fillStyle="#797a7e",s.font="bold 36px Arial",s.textAlign="center",s.fillText("AIRBAG",128,38)});return ai(e,n,0,-.048,.035,.047,.008),Gt(e),Gt(t),e}function ty(i,t){let e=se(i,"Seating and door cards");B(e,ft,0,.251,.07,1.62,.067,3.24),tt(e,Oe,0,.483,.986,1.473,.182,.483,.088),tt(e,Oe,0,.728,1.246,1.457,.601,.207,.082).rotation.x=.22,tt(e,ct,0,.933,1.468,1.445,.078,.498,.037),tt(e,t,0,.999,1.578,.336,.035,.039,.014),tt(e,Oe,0,.541,.031,.23,.158,.494,.069),tt(e,ct,0,.427,-.343,.249,.192,.63,.046),tt(e,xe,0,.524,-.386,.183,.013,.264,.006),tt(e,Cs,0,.533,-.386,.157,.013,.232,.006),Nt(e,pt,[0,.54,-.427],[0,.647,-.441],.019),tt(e,Oe,0,.66,-.441,.071,.067,.092,.027),tt(e,pt,0,.686,-.441,.059,.013,.063,.006);for(let n of wt){let s=n*.377;tt(e,Oe,s,.448,-.068,.512,.157,.514,.067),tt(e,Oe,s,.773,.214,.472,.659,.163,.079).rotation.x=.19;for(let r of wt)Yt(e,Oe,s+r*.203,.772,.156,.064,.321,.102).rotation.x=.19,Nt(e,pt,[s+r*.074,1.03,.271],[s+r*.074,1.181,.286],.008),yt(e,ct,[[s+r*.154,.561,.08],[s+r*.16,.75,.103],[s+r*.123,1.044,.185]],.004);tt(e,Oe,s,1.168,.285,.277,.196,.17,.067).rotation.x=-.109,tt(e,Oe,n*.481,1.058,1.288,.251,.181,.143,.061),tt(e,oi,n*.818,.612,.113,.125,.565,2.45,.058),tt(e,Oe,n*.78,.633,-.026,.139,.114,1.72,.042);for(let r of[-.469,.683])tt(e,xe,n*.753,.787,r,.018,.044,.931,.008),tt(e,ct,n*.745,.746,r-.21,.038,.093,.214,.018),tt(e,pt,n*.719,.76,r-.21,.031,.024,.16,.011);yt(e,ct,[[n*.819,.782,.154],[n*.779,1.031,.127],[n*.69,1.387,.081]],.051)}Gt(e)}function So(i,t,e,n,s){tt(i,pt,t,e,n,s,.083,.034,.014),tt(i,ft,t,e,n+.006,s-.007,.076,.031,.013);for(let r=-3;r<=3;r++)B(i,ct,t,e+r*.009,n+.022,s-.021,.004,.012),B(i,4211012,t,e+r*.009+.002,n+.028,s-.022,.001,.001);for(let r of wt)B(i,ft,t+r*.031,e,n+.023,.004,.063,.006);tt(i,xe,t,e,n+.03,.029,.006,.006,.003)}function ey(i){let t=se(i,"Centre stack");t.position.set(.37,-.318,-.645),tt(t,Cs,0,-.118,0,.328,.385,.068,.028);for(let s of wt)So(t,s*.098,.015,.042,.135),yt(t,pt,[[s*.167,.052,.03],[s*.157,-.139,.034],[s*.141,-.307,.031]],.003);let e=Bt(256,256,s=>{s.translate(128,128),s.fillStyle="#07090a",s.fillRect(-128,-128,256,256),s.fillStyle="#fff";for(let r=0;r<12;r++)s.fillRect(-4,-113,8,21),s.rotate(Math.PI/6);s.rotate(-1.03),s.fillRect(-5,-66,10,68),s.rotate(2.1),s.fillRect(-4,-96,8,98)});Se(t,pt,0,.014,.067,.026,.003),Ut(t,new Fi(.024,48),new Vt({map:e}),0,.014,.067);let n=Bt(640,360,(s,r,o)=>{s.fillStyle="#0f131a",s.fillRect(0,0,r,o),s.fillStyle="#9f1b19",s.fillRect(0,0,r,55),s.fillStyle="#fff",s.font="bold 32px Arial",s.fillText("FM",21,41),s.font="bold 61px Arial",s.textAlign="center",s.fillText("98.5 MHz",320,179),s.font="27px Arial",s.fillText("Band      Stations      Seek      Setup",320,334)});ai(t,n,0,-.122,.037,.193,.109);for(let s of wt){It(t,pt,s*.123,-.161,.042,.021,.018),It(t,ct,s*.123,-.161,.047,.019,.018);for(let r=0;r<3;r++)tt(t,ct,s*.123,-.064-r*.026,.037,.044,.023,.006,.003)}for(let s of[-.09,0,.09])It(t,xe,s,-.247,.041,.037,.02),It(t,ft,s,-.247,.05,.033,.025),B(t,16316671,s,-.221,.063,.003,.011,.003);Gt(t)}function Ip(i,t,e,n){ty(i,n);let s=se(i,"Cockpit"),r=new U(...hr(t));s.position.copy(r);let o=-r.x;if(!e){tt(s,ct,o,-.438,-.889,1.547,.266,.526,.092),Se(s,Oe,0,-.297,-.568,.18,.019),Gt(s);return}let a=ue("Headliner",7236968,.86),l=ee(32,u=>{let f=1.64*u-.82,d=.116*Math.exp(-(((f-o)/.238)**4));return[[f+o,-.308,-1.235],[f+o,-.284,-1.036],[f+o,-.31+d*.52,-.897],[f+o,-.319+d,-.796],[f+o,-.336+d,-.723],[f+o,-.371+d,-.689],[f+o,-.469,-.666],[f+o,-.737,-.723]]});for(let u of l)if(Math.abs(u[0][0])<.237)for(let f of u)f[2]=Math.min(f[2],-.796);Kt(s,oi,l),tt(s,oi,0,-.301,-.819,.473,.237,.133,.065),tt(s,ft,0,-.293,-.779,.427,.208,.046,.022);for(let u of wt){let f=[o+u*.829,-.337,-1.227],d=[o+u*.673,.139,-.329];yt(s,ct,[f,[o+u*.77,-.042,-.789],d],.037),yt(s,ct,[[f[0],-.282,-1.19],[o+u*.747,-.033,-.765],d],.029),yt(s,ct,[[o+u*.812,-.331,-1.206],[o+u*.813,-.307,-.329],[o+u*.812,-.283,.106]],.043)}tt(s,a,o,.134,.218,1.321,.039,1.065,.018),yt(s,ct,[[o-.68,.137,-.326],[o,.169,-.351],[o+.68,.137,-.326]],.026);for(let u of wt){let f=o+u*.367;yt(s,ft,[[f-.262,-.289,-1.071],[f,-.28,-1.075],[f+.278,-.286,-1.08]],.007)}tt(s,ct,o,-.566,-.692,1.573,.349,.148,.061),tt(s,xe,o+.427,-.346,-.657,.491,.069,.054,.013),tt(s,xe,-.316,-.346,-.65,.213,.071,.053,.012),So(s,-.301,-.337,-.61,.166),So(s,1.017,-.337,-.61,.153),It(s,pt,-.299,-.453,-.604,.043,.024),It(s,ct,-.299,-.453,-.585,.039,.022),tt(s,xe,-.299,-.453,-.567,.015,.055,.016,.005).rotation.z=.47,ey(s);let c=uh(s),h=fh(s);return xf(i,s,r,c,h)}function xf(i,t,e,n,s,r=-.335,o=.166){let a=-e.x,l=se(t,"Rear view mirror");l.position.set(a,.108,Math.min(-.574,r-.043)),l.rotation.y=-.265,tt(l,ct,0,0,0,.264,.081,.03,.014),yt(l,ct,[[0,.019,-.016],[0,.051,-.033],[0,.059,.064],[0,(o-.122)/.865,(r-l.position.z)/.865]],.009),l.scale.setScalar(.865);let c=ue("Mirror glass",8753301,.1,.85),h=tt(l,c,0,0,.014,.246,.066,.005,.002);Gt(t);let u=se(i,"Driver view"),f=Bt(16,256,(x,m,g)=>{let y=x.createLinearGradient(0,0,0,g);y.addColorStop(0,"#122838aa"),y.addColorStop(.22,"#34506510"),y.addColorStop(1,"#50607900"),x.fillStyle=y,x.fillRect(0,0,m,g)}),d=ai(u,f,a,.011,-.549,1.46,.291);d.material.depthWrite=!1,u.visible=!1;let p=l.position.x;return n(1,0,0),{group:u,eye:e,screen:h,update(x,m,g,y,_){l.position.x=Math.min(p,Math.max(0,.434*_-.129)),l.rotation.y=-l.position.x*.62,s.rotation.z=-y*1.05,n(x,m,g)}}}var dh=new Vt({color:16733994}),ka=i=>Math.PI*(.754+1.492*i);function _f(i,t,e,n,s){let r=s==="speed",o=s==="fuel",a=o?4:r?n?120:140:8,l=r?20:1,c=Bt(512,512,(u,f,d)=>{u.translate(f/2,d/2);let p=u.createRadialGradient(0,0,12,0,0,251);p.addColorStop(0,n?"#ebece7":"#182339"),p.addColorStop(.88,n?"#bbbdb2":"#0b101d"),p.addColorStop(1,n?"#686864":"#3c6db3"),u.fillStyle=p,u.fillRect(-256,-256,512,512),u.textAlign="center",u.textBaseline="middle";let x=n?"#1a1c1e":"#f0f7ff";for(let m=0;m<=a/l*5;m++){let g=m*l/(5*a),y=ka(g),_=m%5===0;if(u.fillStyle=s==="tach"&&g>.79?"#e73816":x,u.save(),u.rotate(y),u.fillRect(_?196:214,-3,_?36:16,_?7:4),u.restore(),_){u.font="bold "+(r?39:45)+"px Arial";let M=o?["E","","\xBD","","F"][m/5]:m*l/5;u.fillText(M,153*Math.cos(y),153*Math.sin(y))}}u.font="bold 25px Arial",u.fillStyle=x,u.fillText(r?"MPH":o?"FUEL":"\xD71000",0,-66),r&&(u.fillStyle="#0e1a1f",u.fillRect(-96,91,192,52),u.fillStyle=n?"#ffc850":"#c4eaff",u.font="bold 32px monospace",u.fillText("P R N D",0,118))});It(i,ft,t,0,0,e+.007,.02),Se(i,n?xe:pt,t,0,.011,e+.002,.0036),Ut(i,new Fi(e,64),new Vt({map:c}),t,0,.012);let h=se(i,r?"Speedometer":o?"Fuel":"Tachometer");return h.position.set(t,0,.016),B(h,dh,e*.373,0,0,e*.953,.0032,.002),It(i,ft,t,0,.02,.01,.006),h.rotation.z=-ka(.78),u=>h.rotation.z=-ka(Math.min(1,u/a))}function ny(i){let t=se(i,"Horizontal speedometer");t.position.set(0,-.28,-.74),tt(t,bo,0,0,-.026,.51,.178,.052,.012),tt(t,pt,0,0,.001,.456,.142,.008,.004);let e=Bt(1100,320,(s,r,o)=>{s.fillStyle="#10151a",s.fillRect(0,0,r,o),s.textAlign="center",s.fillStyle="#e9e7d0",s.font="bold 42px Arial";for(let a=0;a<=85;a++){let l=80+a*11;s.fillRect(l-1,105,a%5?2:4,a%5?12:27),a%10===0&&s.fillText(a,l,84)}s.fillStyle="#c4b16d",s.fillRect(66,139,964,4),s.font="27px Arial";for(let a=0;a<=130;a+=10)s.fillText(a,80+11*a/1.609,174);s.fillText("km/h",1015,174),s.font="bold 28px Arial",s.fillStyle="#e9e7d0",s.fillText("MPH",550,37),s.fillText("E   \u25B0\u25B0\u25B0\u25B0   F",196,255),s.fillText("P   R   N   D   2   1",546,255),s.fillText("C   \u25B0\u25B0   H",904,255)});ai(t,e,0,0,.007,.361,.132);let n=B(t,dh,0,.02,.011,.004,.054,.003);return n.name="Speedometer",B(t,dh,.009,-.045,.011,.014,.003,.002),(s,r)=>{n.position.x=(80+11*Math.min(85,r)-550)*.361/1100}}function Pp(i,t){if(t==="atlas")return{update:uh(i,"ATLAS"),wheel:fh(i)};if(t==="prizm"||t==="camry"||t==="tempo")return iy(i,t);let e=t==="crown",n=t==="element",s;if(e)s=ny(i);else{let l=se(i,"Instruments");l.position.set(0,-.269,-.756);let c=_f(l,0,.082,n,"speed"),h=_f(l,-.145,.054,n,"tach");_f(l,.145,.054,n,"fuel"),Gt(l),s=(u,f,d)=>{c(f),h(.72+5.71*d)}}let r=se(i,"Column"),o=se(r,"Steering wheel");r.position.set(0,-.308,-.563),r.rotation.x=-.21;let a=e?vo:Oe;Se(o,a,0,0,0,e?.19:.181,e?.014:.019),Se(o,e?vo:ft,0,0,.009,e?.182:.165,.0015),It(r,ct,0,-.023,-.083,.046,.114);for(let l of wt)if(Nt(r,ct,[0,0,-.091],[l*.197,.023,-.087],.01),tt(r,ct,l*.189,.023,-.087,.059,.025,.026,.011),e)tt(o,a,l*.125,.011,0,.138,.048,.033,.012).rotation.z=l*.17,tt(o,a,l*.091,-.098,0,.039,.137,.031,.012).rotation.z=l*.49;else{tt(o,Oe,l*.128,0,0,.113,.066,.041,.019).rotation.z=l*.12,tt(o,n?Mo:xe,l*.126,.004,.021,.069,.045,.013,.006);for(let c=-1;c<=1;c++)tt(o,ct,l*(.121+c*.016),.006,.028,.013,.019,.006,.002);yt(o,Oe,[[l*.045,-.018,0],[l*(n?.041:.069),-.103,.002],[l*(n?.024:.093),n?-.173:-.149,0]],.022),yt(o,xe,[[l*.052,-.041,.02],[l*(n?.038:.073),-.101,.021],[l*(n?.023:.088),n?-.154:-.139,.018]],.005)}return e&&(yt(r,pt,[[.041,0,-.137],[.144,.016,-.109],[.237,.052,-.097]],.007),tt(r,pt,.237,.052,-.097,.062,.028,.033,.013).rotation.z=.48),tt(o,a,0,-.008,.012,e?.207:.169,e?.12:.132,.056,.027),e&&(tt(o,ue("Horn pad piping",8947329,.64),0,-.006,.04,.176,.088,.009,.004),tt(o,a,0,-.006,.044,.172,.084,.009,.004)),Ci(o,t,0,0,e?.05:.047,e?.023:.026),Gt(r),Gt(o),{wheel:o,update:s}}function iy(i,t){let e=t==="tempo"?Is:Oe,n=t==="prizm",s=n||t==="tempo",r=n?"#ffefd4":s?"#c2f6db":"#eff4e6",o=se(i,"Analog instruments");o.position.set(0,-.266,-.754);let a=(f,d,p,x,m)=>{let g=f==="Speedometer",y=f==="Tachometer",_=Bt(512,512,S=>{S.translate(256,256),S.textAlign="center",S.textBaseline="middle",S.fillStyle=s?"#101619":"#111216",S.fillRect(-256,-256,512,512);let A=5*x/m;for(let b=0;b<=A;b++){let w=ka(b/A),v=b%5===0;if(S.fillStyle=y&&b/A>=.8?"#ed5427":r,S.save(),S.rotate(w),S.fillRect(v?199:219,-2,v?39:17,v?6:4),S.restore(),v){let T=b/5*m,R=g||y?T:T===0?f==="Fuel"?"E":"C":T===x?f==="Fuel"?"F":"H":"";S.font="bold "+(g?36:41)+"px Arial",S.fillText(R,157*Math.cos(w),157*Math.sin(w))}}S.font="bold 26px Arial",S.fillStyle=r,S.fillText(g?"MPH":y?"\xD71000 r/min":f.toUpperCase(),0,g&&!s?57:-68),g&&(s||(S.strokeStyle=r,S.lineWidth=4,S.beginPath(),S.arc(0,-45,51,Math.PI,2*Math.PI),S.stroke(),S.fillText("E",-65,-49),S.fillText("F",65,-49),S.strokeStyle="#ff6930",S.lineWidth=6,S.beginPath(),S.moveTo(0,-45),S.lineTo(32,-75),S.stroke()),S.fillStyle="#040505",S.fillRect(-105,87,210,49),S.font="bold 35px monospace",S.fillStyle=r,S.fillText(s?"0 1 9 9 2":"0 1 9 9 9",0,112))});It(o,ft,d,0,0,p+.005,.015),Se(o,s?ct:Oe,d,0,.009,p+.001,.003),Ut(o,new Fi(p,64),new Vt({map:_}),d,0,.011);let M=se(o,f);return M.position.set(d,0,.016),B(M,dh,p*.38,0,0,p*.985,.003,.002),It(o,ct,d,0,.018,.009,.005),S=>M.rotation.z=-ka(Math.min(1,S/x))},l=a("Speedometer",s?0:.069,s?.084:.072,n?110:s?100:140,s?10:20),c=s?null:a("Tachometer",-.084,.066,8,1);s&&a("Fuel",.138,.041,4,1)(3),s&&a("Temp",-.138,.041,4,1)(1.9),Gt(o);let h=se(i,"Column"),u=se(h,"Steering wheel");h.position.set(0,-.307,-.566),h.rotation.x=-.205,Se(u,e,0,0,0,.184,s?.015:.018),Se(u,ft,0,0,.009,.17,.0017),It(h,ct,0,-.023,-.089,.047,.125);for(let f of wt)if(Nt(h,ct,[0,0,-.089],[f*.206,.032,-.079],.009),tt(h,ct,f*.193,.031,-.079,.066,.024,.026,.01).rotation.z=f*.151,tt(u,e,f*.126,.002,0,.119,s?.059:.048,.042,.018).rotation.z=f*(s?.065:.173),s){tt(u,ct,f*.134,.001,.019,.048,.039,.009,.004);for(let d of[-.009,.009])B(u,e,f*.134,d,.024,.041,.014,.005)}else yt(u,e,[[f*.053,-.046,0],[f*.048,-.099,.002],[f*.026,-.173,0]],.02);return tt(u,e,0,-.007,.01,s?.211:.181,s?.122:.137,.059,s?.015:.029),tt(u,ct,0,-.005,.04,s?.182:.166,s?.099:.111,.009,.004),tt(u,e,0,-.005,.044,s?.178:.162,s?.095:.107,.009,.004),Ci(u,t,0,0,.052,s?.036:.029),Gt(u),Gt(h),{wheel:u,update(f,d,p){l(d),c&&c(.78+5.65*p)}}}var sy=Ei("Gray upholstery",7501435,.81),yf=Ei("Burgundy cloth",9513784,.86),Va=Ei("Dark red dash pad",6035490,.79),To=Ei("Graphite cloth",4343892,.83),vf=Ei("Light gray velour",12368308,.85),Mf=Ei("Warm gray dash pad",10000016,.78);function ry(i,t,e,n){let{id:s,width:r}=t,o=s==="crown",a=s==="odyssey",l=s==="element",c=s==="camry"||s==="prizm"||s==="tempo",h=s==="tempo",u=se(i,"Upholstery"),f=o?vf:h?yf:c||l||a?sy:Oe,d=r/2-.107,p=n.y-1.23,x=c?[.205,s==="prizm"?.91:h?.957:1.026]:o?[.206,1.136]:l?[.186,1.111]:a?[.011,.927,1.826]:[.191,1.097,1.91];B(u,h?Va:ft,0,.274,.274,d*2,.072,3.44);for(let[m,g]of x.entries()){let y=p+.466+(m?.026:0),_=o||c&&m===1||m===2||m===1&&s==="atlas";_&&(tt(u,f,0,y,g-.252,Math.min(1.471,2*d),.183,.51,.081),tt(u,f,0,y+.291,g,Math.min(1.471,2*d),.624,.197,.073).rotation.x=.148);for(let M of wt){let S=M*(m===2?.447:-n.x);if(o){for(let A=-3;A<=3;A++){let b=S+A*.068;yt(u,Mf,[[b,y+.109,g-.128],[b,y+.326,g-.095],[b,y+.531,g-.064]],.002),yt(u,Mf,[[b,y+.085,g-.446],[b,y+.092,g-.352],[b,y+.092,g-.128]],.002)}!m&&M===1&&tt(u,vf,0,y+.156,g-.24,.209,.135,.408,.052)}if(!_){tt(u,f,S,y,g-.246,.507,.166,.511,.073),tt(u,f,S,y+.301,g,.487,.671,.179,.076).rotation.x=.167;for(let A of wt)Yt(u,l?Mo:f,S+A*.21,y+.314,g-.067,.059,.314,.101).rotation.x=.164,yt(u,ct,[[S+A*.161,y+.056,g-.118],[S+A*.141,y+.471,g-.067],[S+A*.114,y+.578,g-.021]],.003);tt(u,ft,S,y-.122,g-.152,.338,.166,.36,.042)}if(c)for(let A=-2;A<=2;A++){let b=S+A*.057;yt(u,h?Va:oi,[[b,y+.101,g-.122],[b,y+.4,g-.071],[b,y+.539,g-.053]],.0026)}if(!((o||h)&&m)){for(let A of wt)Nt(u,pt,[S+A*.069,y+.574,g+.052],[S+A*.069,y+.696,g+.052],.008);tt(u,f,S,y+.703,g+.054,.277,.179,.154,.055)}}}for(let m of wt){tt(u,o?vo:h?Is:oi,m*d,e.cowl-.322,.125,.096,.632,2.48,.046),tt(u,f,m*(d-.036),e.cowl-.289,.108,.147,.098,1.914,.041);for(let g of h?[-.34]:[-.5,.715])tt(u,o?bo:h?Va:c?To:xe,m*(d-.053),e.cowl-.099,g,.026,.054,.954,.01),tt(u,ft,m*(d-.069),e.cowl-.151,g-.146,.027,.068,.221,.012),tt(u,pt,m*(d-.089),e.cowl-.146,g-.146,.021,.024,.149,.01)}if(c){let m=e.tail-.04;tt(u,h?yf:oi,0,m,1.323,1.287,.047,.43,.022);for(let g of wt)It(u,ct,g*.465,m+.026,1.332,.083,.008).rotation.x=0}!o&&!l&&(tt(u,h?Is:Oe,0,.484+p,.053,.243,.233,.52,.054),tt(u,h?Va:ct,0,.481+p,-.421,.254,.193,.524,.039),a||(tt(u,xe,0,.586+p,-.389,.173,.022,.206,.011),Nt(u,pt,[0,.592+p,-.377],[0,.699+p,-.391],.018),tt(u,h?Is:Oe,0,.711+p,-.391,.072,.071,.092,.035))),Gt(u)}function Lp(i,t,e,n){It(i,xe,t,e,n,.063,.026),It(i,ft,t,e,n+.013,.056,.014),Se(i,pt,t,e,n+.022,.054,.003);for(let s=-3;s<=3;s++)B(i,oi,t,e+s*.013,n+.023,.101-s*s*.004,.005,.01);tt(i,xe,t,e,n+.029,.029,.008,.006,.003)}function oy(i,t,e){let n=se(i,"Radio and climate controls"),s=t==="atlas",r=t==="odyssey",o=t==="crown",a=t==="element";if(n.position.set(e,-.322,-.64),t==="tempo"||t==="camry"||t==="prizm"){let u=t==="tempo";tt(n,u?Is:oi,0,-.108,0,.325,.359,.079,u?.012:.032);for(let d of wt){let p=d*.078;tt(n,ft,p,.006,.041,.137,.07,.017,.008);for(let x=-3;x<=3;x++)B(n,To,p,.006+x*.009,.053,.129,.004,.014);B(n,ct,p,.006,.065,.025,.01,.007)}let f=Bt(800,244,(d,p,x)=>{d.fillStyle="#121416",d.fillRect(0,0,p,x),d.fillStyle="#081914",d.fillRect(52,22,p-104,82),d.font="bold 55px monospace",d.textAlign="center",d.fillStyle=u?"#76e7bd":"#b5eda1",d.fillText("FM  98.5   ST",400,81),d.fillStyle="#030303",d.fillRect(165,119,470,31),d.font="bold 25px Arial",d.fillStyle="#d7d8d7",d.fillText("AM   FM    1    2    3    4    5    6    TAPE",400,212)});tt(n,ct,0,-.093,.045,.292,.111,.032,.008),ai(n,f,0,-.093,.063,.237,.093);for(let d of wt)It(n,ft,d*.126,-.103,.067,.018,.019),B(n,xe,d*.126,-.092,.078,.002,.009,.003);if(u)for(let d=0;d<2;d++){let p=-.188-d*.04;tt(n,ct,0,p,.048,.252,.033,.014,.004);for(let x=-6;x<=6;x++)B(n,d?xe:x<0?4492484:13455418,x*.018,p+.009,.056,.013,.003,.002);tt(n,To,d?.04:-.04,p,.065,.026,.031,.024,.005)}else for(let d of[-.085,0,.085])It(n,ft,d,-.209,.046,.034,.023),Se(n,u?ct:To,d,-.209,.064,.034,.004),B(n,xe,d,-.185,.063,.004,.012,.003);Gt(n);return}if(tt(n,o?bo:s?Cs:a?Mo:xe,0,-.092,0,o?.396:.362,.369,.076,o?.009:.03),a)for(let u of wt)Lp(n,u*.145,.005,.046);else if(s)for(let u of wt){tt(n,pt,u*.165,-.065,.049,.061,.158,.021,.009),B(n,ft,u*.165,-.065,.062,.053,.151,.012);for(let f=-5;f<=5;f++)B(n,oi,u*.165,-.065+f*.012,.071,.046,.004,.006)}else for(let u of wt)So(n,u*.087,.009,.042,.154);let c=Bt(600,288,(u,f,d)=>{u.fillStyle=s?"#101c30":o?"#0c1616":"#18212b",u.fillRect(0,0,f,d),u.textAlign="center",u.font="bold 88px monospace",u.fillStyle=o?"#74db9a":a?"#ff9844":r?"#95d3ec":"#ecf5ff",u.fillText(o?"FM  98.5":"98.5 MHz",300,143),u.font="bold 32px Arial",u.fillText(s?"Radio        Media        Setup":o?"AM     FM     TAPE":"FM1    1    2    3    4    5    6",300,244)}),h=s?-.06:a?.006:-.094;tt(n,ft,0,h,.049,a?.163:.253,s?.149:.096,.026,.009),ai(n,c,0,h,.064,a?.137:.199,s?.121:.077);for(let u of wt)It(n,pt,u*(a?.065:.114),h-.039,.071,.016,.016),It(n,ct,u*(a?.065:.114),h-.039,.081,.014,.017);for(let u of[-.083,0,.083]){let f=a?-.116:-.199;It(n,pt,u,f,.045,.032,.021),It(n,ct,u,f,.057,.029,.022),B(n,14870255,u,f+.021,.07,.004,.011,.003)}if(r||a){let u=r?-.134:0,f=r?-.132:-.213;Nt(n,pt,[u,f,.023],[u,f+.054,.132],.012),tt(n,Oe,u,f+.051,.149,.049,.078,.061,.022)}Gt(n)}function Dp(i,t,e){let{id:n,width:s,height:r}=t,o=n==="crown",a=n==="element",l=new U(...hr(t)),c=-l.x,h=s/2,u=e.a-l.z,f=l.z-e.front,d=r-l.y-(o?.054:.093),p=se(i,"Cockpit");p.position.copy(l),ry(i,t,e,l);let x=n==="tempo"||n==="camry"||n==="prizm",m=o?Mf:n==="tempo"?Va:oi,g=n==="tempo"?Is:x?To:o?bo:a?Mo:xe;Kt(p,m,ee(44,S=>{let A=h*(S*2-1)+c,b=.112*Math.exp(-((A/.241)**6));return[[A,e.cowl-l.y+.032,-f-.019],[A,-.286,-f*.86],[A,-.277+b*.62,-.921],[A,-.329+b,-.802],[A,-.376,-.788],[A,-.434,-.671]]})),tt(p,o?vo:m,c,-.549,-.696,s-.151,.324,.173,.05);let y=o?.243:.209;for(let S of wt){let A=c+S*(h-.085),b=S*y;tt(p,g,(b+A)/2,-.346,-.67,Math.abs(A-b),o?.145:.088,.061,.018)}tt(p,m,0,-.295,-.862,o?.538:.474,.233,.158,o||n==="tempo"?.021:.066),tt(p,ft,0,-.277,-.818,.434,.207,.047,.016);for(let S of wt){let A=[c+S*(h-.068),e.cowl-l.y,-f],b=[c+S*(h*e.roof-.012),d,u],w=A.map((T,R)=>(T+b[R])/2);w[0]+=S*.02,w[2]-=.04,yt(p,m,[A,w,b],o?.03:.041),yt(p,ct,[A,[c+S*(h-.095),e.cowl-l.y,.158]],.031);let v=c+S*h*.43;yt(p,ft,[[v-.238,-.273,-f*.89],[v,-.269,-f*.89],[v+.238,-.273,-f*.89]],.006)}if(tt(p,o?vf:n==="tempo"?yf:ft,c,d+.007,(u+e.b-l.z)/2,h*e.roof*1.96,.034,e.b-e.a,.016),yt(p,m,[[c-h*e.roof,d,u],[c,d+.018,u],[c+h*e.roof,d,u]],.027),a)Lp(p,-.308,-.324,-.604);else if(x){tt(p,ft,-.294,-.331,-.616,.121,.076,.026,.009);for(let S=-3;S<=3;S++)B(p,To,-.294,-.331+S*.009,-.599,.112,.004,.012);tt(p,ct,-.294,-.331,-.59,.028,.012,.009,.004)}else So(p,-.319,-.334,-.623,.142);It(p,pt,-.315,-.452,-.601,.036,.027),It(p,ct,-.315,-.452,-.584,.032,.02),oy(p,n,c);let{wheel:_,update:M}=Pp(p,n);return xf(i,p,l,M,_,u,x?d+.024:d)}var ay={prizm:{nose:.624,cowl:.77,tail:.84,front:-1.013,back:1.44,a:-.384,b:.725,roof:.784,corner:.211,split:.117,post:.969,base:.149},camry:{nose:.675,cowl:.828,tail:.912,front:-1.162,back:1.638,a:-.323,b:.818,roof:.763,corner:.292,split:.154,post:1.113,base:.152},tempo:{nose:.642,cowl:.794,tail:.869,front:-1.039,back:1.521,a:-.368,b:.743,roof:.779,corner:.218,split:.477,base:.159},atlas:{nose:1.026,cowl:1.104,tail:1.147,front:-1.293,back:2.307,a:-.542,b:2.019,roof:.852,corner:.185,split:.236,post:1.304,base:.226},element:{nose:.892,cowl:1.012,tail:1.048,front:-1.118,back:2.004,a:-.602,b:1.89,roof:.893,corner:.126,split:.398,post:1.09,base:.222},odyssey:{nose:.781,cowl:1.012,tail:1.103,front:-1.674,back:2.29,a:-.646,b:2.079,roof:.81,corner:.248,split:.093,post:1.316,base:.185},crown:{nose:.799,cowl:.849,tail:.894,front:-1.103,back:1.481,a:-.567,b:.973,roof:.84,corner:.124,split:.181,post:.815,base:.176}},ly=new Vt({transparent:!0,depthWrite:!1,map:Bt(128,256,i=>{i.filter="blur(6px)",i.fillStyle="#000c",i.fillRect(11,14,106,228)})});function Up(i){let t=new ce,e=se(t,"Coachwork"),n=se(t,"Windshields"),{id:s,width:r,length:o,height:a,radius:l}=i;t.name=i.year+" "+i.name;let c=ay[s],{front:h,back:u,a:f,b:d,roof:p,split:x,post:m,corner:g,base:y,cowl:_,tail:M,nose:S}=c,A=s==="atlas",b=s==="element",w=s==="odyssey",v=s==="crown",T=s==="camry",R=s==="tempo",L=s==="prizm",D=T||R||L,N=r/2,V=o/2,O=V-g,F=i.base/2,k=l+(A?.054:.046),Y=ue(i.paint+" enamel",i.color,v?.286:.236,A?.19:.39,{clearcoat:1,clearcoatRoughness:.116}),it=ue("Brake lamp",10093841,.177,.18,{emissive:4259841,clearcoat:1}),ot=P=>P<h?ye(_,S,((h-P)/(h+O))**(v?1.18:1.79)):ye(_,M,(P-h)/(O-h)),ut=P=>N-.014+.015*Math.exp(-((Math.abs(P)-F)**2)/.165)-(T?.092:L?.073:R?.065:w?.074:v?.019:.041)*Math.max(0,(Math.abs(P)-O+.45)/.45)**2,At=P=>(1-P*P)*(v?.022:.042)+.011*Math.sin(P*Math.PI)**2,Ot=P=>Math.abs(Math.abs(P)-F)<=k+1e-5?l+Math.sqrt(Math.max(0,k**2-(Math.abs(P)-F)**2)):y,Zt=[],nt=new Set([...ee(72,P=>ye(-O,O,P)),h,u,-O,O]);for(let P of[-F,F]){for(let q of ee(36,et=>Math.cos(Math.PI*et)))nt.add(P+k*q);for(let q of wt)nt.add(P+q*(k+.006))}let rt=[...nt].sort((P,q)=>P-q),Et=Ut(t,new Me(r+.71,o+1.02),ly,0,.022,0);Et.name="Ground shadow",Et.rotation.x=-Math.PI/2,B(e,ft,0,y+.021,0,r-.473,.064,o-.31);for(let P of wt){let q=(Z,Ht,vt=0)=>[P*(ut(Z)-vt),Ht,Z],et=rt.map(Z=>{let Ht=Ot(Z),vt=ot(Z),I=vt-(v?.055:D?.073:.105);return[[.229,Ht],[.021,Ht],[.008,y+.067],[.017,y+.152],[.012,b?.685:y+.265],[.002,I-.046],[0,I],[.014,I+.016],[.016,vt-.028],[.033,vt-.009],[.059,vt]].map(([E,G],J)=>q(Z,J<2?G:Math.max(Ht+J*5e-4,G),E))});Kt(e,ft,et.map(Z=>Z.slice(0,2))),Kt(e,ft,rt.map(Z=>[q(Z,y,.229),q(Z,Ot(Z),.229)])),Kt(e,b?Ri:Y,et.map(Z=>Z.slice(1,5))),Kt(e,Y,et.map(Z=>Z.slice(4,7))),Kt(e,Y,et.map(Z=>Z.slice(6)));for(let Z of[-F,F]){let Ht=b?.114:A?.063:.029;Kt(e,b?Ri:A?ct:Y,ee(44,vt=>{let I=vt*Math.PI;return[[0,.021],[.09,-.005],[.53,-.014],[.91,-.006],[1,.012]].map(([E,G])=>q(Z+(k+E*Ht)*Math.cos(I),l+(k+E*Ht)*Math.sin(I),G))})),Zt.push(Rp(t,P,Z,i))}let W=F-k;if(yt(e,A?ct:b?Ri:Y,[-W,0,W].map(Z=>q(Z,y+.044,.011)),.043),(A||w)&&yt(e,pt,[-W,0,W].map(Z=>q(Z,y+.083,-.012)),.008),v||D)for(let[Z,Ht]of[[-O,-F-k],[-W,W],[F+k,O]]){let vt=ee(18,I=>ye(Z,Ht,I));if(D){let I=L?.397:R?.413:.449;Kt(e,R||L?ct:Y,vt.map(E=>[q(E,I-.032,.009),q(E,I-.022,-.005),q(E,I+.019,-.006),q(E,I+.028,.008)])),R&&yt(e,Y,vt.map(E=>q(E,.583,-.004)),.003);continue}Kt(e,ct,vt.map(I=>[q(I,.437,-.009),q(I,.505,-.008)]));for(let I of[.433,.51])yt(e,pt,vt.map(E=>q(E,I,-.012)),.006)}for(let Z of[-W+.048,x,...R?[]:[b?.93:m]]){let Ht=Z>W-.011;yt(e,ft,[q(Z,ot(Z),.057),q(Z,ot(Z)-.038,.012),q(Z,ot(Z)-.105,-.003),...Ht?[q(Z-.048,T||L?.669:.777,-.004),q(W-.012,T||L?.514:.609,-.004)]:[],q(Ht?W-.025:Z,y+.209,-.001),q(Ht?W-.025:Z,y+.071,.005)],.004)}for(let Z of b||R?[x-.151]:[x-.142,w?x+.17:m-.151]){let Ht=ot(Z)-.139;Yt(e,ft,P*ut(Z),Ht,Z,.014,.037,.102),tt(e,b||R||L?ct:v||w?pt:Y,P*(ut(Z)+.014),Ht+.005,Z,.042,.033,.181,.014),A&&B(e,pt,P*(ut(Z)+.036),Ht+.01,Z,.004,.006,.149)}if(w&&yt(e,ft,ee(16,Z=>q(1.206+Z*.977,.958,-.007)),.012),b)for(let Z of wt)Kt(e,Ri,ee(20,Ht=>{let vt=Z*ye(F-.52,O,Ht);return[q(vt,Math.max(.68,Ot(vt)),-.007),q(vt,.824+.055*Math.sin(Math.PI*Ht),-.006)]}));let $=h+(w?.627:.312),Ct=ot($)+.087,ht=N+.094;yt(e,ct,[[P*(N-.091),Ct-.104,$],[P*N,Ct-.043,$],[P*ht,Ct,$]],.031),tt(e,v?pt:R||L?ct:b?Ri:Y,P*ht,Ct,$,.251,A||b?.175:.138,.163,.06),tt(e,ct,P*ht,Ct,$+.076,.228,A||b?.152:.119,.029,.014),Yt(e,pt,P*ht,Ct,$+.086,.106,A||b?.069:.054,.017),(A||w)&&tt(e,Be,P*ht,Ct-.014,$-.082,.18,.014,.012,.006)}for(let P of[!1,!0]){let q=rt.filter(W=>P?W>=u:W<=h),et=(W,$)=>[$*(ut(W)-.059),ot(W)+At($),W];if(Kt(e,Y,q.map(W=>ee(36,$=>et(W,$*2-1)))),!P||v||D)for(let W of wt)yt(e,ft,q.map($=>et($,W*(P?.78:ye(.68,.9,($+O)/(h+O))))),.003),P||yt(e,Y,q.map($=>et($,W*(v?.042:.546))),.006)}let jt=a-(v?.061:.078),Rt=(P,q)=>[P*(N*p+.012*Math.sin(Math.PI*q)),jt+.032*Math.sin(Math.PI*q),ye(f,d,q)],te=(P,q,et)=>{let W=q?u:h,[$,Ct,ht]=Rt(P,+q),Z=Math.sin(et*Math.PI);return[ye(P*(ut(W)-.059),$,et)+P*.018*Z,ye(ot(W),Ct,et)+.018*Z,ye(W,ht,et)+(q?1:-1)*Z*(D?.076:v?.027:.039)]};Kt(e,Y,ee(32,P=>ee(32,q=>{let[et,W,$]=Rt(1,P);return[(2*q-1)*et,W+At(2*q-1),$]})));for(let P of[!1,!0]){let q=(et,W)=>{let[$,Ct,ht]=te(1,P,et);return[W*$,Ct+At(W),ht+(P?1:-1)*.054*(1-W*W)*Math.sin(Math.PI*et)]};for(let[et,W,$]of[[0,.067,ft],[.067,.941,pr],[.941,1,ft]])Kt($===pr?n:e,$,ee(14,Ct=>ee(28,ht=>q(ye(et,W,Ct),ht*2-1))));if(P){for(let et=1;et<=10;et++)yt(e,ct,ee(16,W=>q(.084*et,1.77*W-.885)),9e-4);D?(tt(e,ct,0,M+.028,u-.154,.341,.061,.16,.028),tt(e,it,0,M+.033,u-.073,.293,.026,.009,.004)):v||(tt(e,Y,0,jt+.014,d+.066,N*p*2,.06,.179,.029),tt(e,it,0,jt+.009,d+.156,.37,.024,.011,.005),yt(e,ct,[q(.101,0),q(.153,.31),q(.193,.652)],.012))}else for(let et of[-.42,.41])yt(e,ct,ee(9,W=>q(.084+.021*W,et+W*.746-.373)),.008)}for(let P of wt){let q=ee(24,W=>{let[$,Ct,ht]=te(P,!1,W),[Z,Ht,vt]=te(P,!0,W),I=J=>{let st=(J-ht)/(vt-ht);return[ye($,Z,st)+P*.011*Math.sin(Math.PI*st),ye(Ct,Ht,st),J]},E=vt-(D?ye(R?.291:.346,.137,W):v?.189:b?.151:.203)-.061*W**8-.047*(1-W)**10;if(D){let J=x-W*(R?.107:.066),st=ht+.069+.051*W**7+.034*(1-W)**7,Q=[ht,st,J-.051,J+.051];return(T||L)&&Q.push(E-.215*(1-W)-.056,E-.215*(1-W)-.026),[...Q,E,vt].map(I)}let G=v?ye(.884,.639,W):m-.045*W;return[ht,ht+.075+.047*W**8+.048*(1-W)**10,x-.054-.062*W,x+.054-.062*W,G-.051,G+.051,E,vt].map(I)}),et=q[0].length-1;for(let W=0;W<et;W++)Kt(e,W===0||W===et-1?Y:W%2?pr:ct,q.map($=>$.slice(W,W+2)));for(let W of[0,et])yt(e,Y,q.map($=>$[W]),.021);for(let W of[1,et-1])yt(e,v?pt:ft,q.map($=>$[W]),.013);yt(e,Y,ee(22,W=>Rt(P,W)),.023);for(let W of[q[0],q.at(-1)])yt(e,ft,W.slice(1,-1),.015),(v||A||T)&&yt(e,pt,W.slice(1,-1).map(([$,Ct,ht])=>[$+P*.014,Ct,ht]),.007);if(w||A){yt(e,A?pt:ct,ee(22,W=>{let[$,Ct,ht]=Rt(P,W);return[$-P*.089,Ct+.063-.042*(2*W-1)**10,ht]}),.024);for(let W of[.085,.51,.915]){let[$,Ct,ht]=Rt(P,W);tt(e,ct,$-P*.089,Ct+.029,ht,.062,.064,.117,.026)}}}Cp(e,i,Y,it,{edge:O,span:ut,bow:At,belt:ot,pillar:te,base:y});for(let P of e.children)P.isGroup&&Gt(P);Gt(e);let ke=Dp(t,i,c);return{root:t,wheels:Zt,dash:ke,hide:[n],brake(P){it.emissive.setHex(P?16717842:4259841)}}}var cy=ue("Touring tire",1513242,.81),bf=ue("Brushed steel",8488074,.39,.68);function Np(i,t,e){let n=se(i,(t<0?"Left":"Right")+(e<0?" front":" rear"));n.position.set(t*.789,.333,e);let s=se(n,"215/55 R17");s.rotation.y=t*Math.PI/2;let r=[[.214,-.09],[.26,-.106],[.296,-.107],[.322,-.096],[.332,-.08]];for(let a of[-.062,-.024,.024,.062])r.push([.333,a-.004],[.326,a-.003],[.326,a+.003],[.333,a+.004]);r.push([.332,.08],[.322,.096],[.296,.107],[.26,.11],[.222,.102],[.214,.09]),Ut(s,new Mi(r.map(([a,l])=>new _t(a,l)),64),cy).rotation.x=Math.PI/2;for(let a of[.232,.238,.303])Se(s,ft,0,0,.106,a,.0019);It(s,ct,0,0,-.012,.216,.087),It(s,bf,0,0,.037,.164,.012);for(let a of[.122,.135,.157])Se(s,ct,0,0,.043,a,.001);It(s,ct,0,0,.056,.081,.024),Se(s,xe,0,0,.087,.208,.012),Se(s,pt,0,0,.097,.213,.004),It(s,xe,0,0,.078,.075,.024);for(let a=0;a<5;a++){let l=a*Math.PI*.4,c=(f,d,p)=>[f*Math.sin(l)+d*Math.cos(l),f*Math.cos(l)-d*Math.sin(l),p];for(let f of wt)Kt(s,xe,[[.052,.018,.017,.09],[.097,.023,.02,.105],[.17,.035,.015,.11],[.207,.047,.018,.096]].map(([p,x,m,g])=>[c(p,f*x-m,g-.031),c(p,f*x-m,g-.004),c(p,f*x-m*.75,g),c(p,f*x+m*.76,g),c(p,f*x+m,g-.005),c(p,f*x+m,g-.031)]));let[h,u]=c(.054,0,0);It(s,ft,h,u,.092,.012,.005),It(s,bf,h,u,.095,.007,.004)}Gt(s);let o=hs(s,0,0,.101,.034);return Gt(o),tt(i,bf,t*.838,.333,e+.132,.037,.124,.057,.014),n}var hy=ue("Amber side marker",16085268,.24,.22,{clearcoat:1}),uy=new Vt({transparent:!0,depthWrite:!1,map:Bt(128,256,i=>{i.filter="blur(6px)",i.fillStyle="#000d",i.fillRect(12,15,104,226)})}),Ga=-1.19,Sf=1.73,mr=2.13,wo=.373,mh=i=>Math.min(1,Math.max(0,i)),Xn=i=>.917+.029*i-.1*mh((Ga-i)/.94)**1.7,Vi=i=>.905+.011*Math.exp(-((Math.abs(i)-1.4)**2)/.15)-.057*mh((Math.abs(i)-1.65)/.48)**2,ph=i=>Math.abs(Math.abs(i)-1.4)<=wo+1e-5?.333+Math.sqrt(Math.max(0,wo**2-(Math.abs(i)-1.4)**2)):.158,gh=i=>.046*(1-i*i)+.015*Math.sin(Math.PI*i)**2,Tf=i=>Vi(i)-.067;function fy(i,t){let e=new Set([...ee(76,r=>ye(-mr,mr,r)),Ga,Sf,-mr,mr]);for(let r of[-1.4,1.4]){for(let o of ee(32,a=>Math.cos(Math.PI*a)))e.add(r+wo*o);for(let o of wt)e.add(r+o*(wo+.008))}let n=[...e].sort((r,o)=>r-o),s=(r,o)=>[[.205,ph(r)],[.023,ph(r)],[.009,.22],[.019,.315],[.004,.52],[.001,.7],[0,Xn(r)-.101],[.013,Xn(r)-.082],[.018,Xn(r)-.043],[.037,Xn(r)-.014],[.067,Xn(r)]].map(([a,l],c)=>[o*(Vi(r)-a),c<2?l:Math.max(ph(r)+.001*c,l),r]);for(let r of wt){let o=n.map(l=>s(l,r));Kt(i,ft,o.map(l=>l.slice(0,2))),Kt(i,t,o.map(l=>l.slice(1,7))),Kt(i,t,o.map(l=>l.slice(6))),Kt(i,ft,n.map(l=>[[r*(Vi(l)-.205),.15,l],[r*(Vi(l)-.205),ph(l),l]]));for(let l of[-1.4,1.4])Kt(i,t,ee(40,c=>[[0,.023],[.004,.001],[.019,-.003],[.032,.005]].map(([h,u])=>{let f=l+(wo+h)*Math.cos(Math.PI*c);return[r*(Vi(f)-u),.333+(wo+h)*Math.sin(Math.PI*c),f]})));let a=(l,c,h)=>[r*(Vi(l)-h),c,l];for(let[l,c]of[[-.982,-.976],[.153,.124],[1.178,.974]]){let h=l>1;yt(i,ft,[a(l,Xn(l),.064),a(l,Xn(l)-.035,.018),a(l,Xn(l)-.1,-.002),...h?[a(1.132,.644,-.003),a(1.034,.53,-.003)]:[],a(c,.38,.008),a(c,.22,.008)],.004)}for(let l of[-.021,1.012]){let c=Xn(l)-.11;Yt(i,ft,r*(Vi(l)-.004),c,l,.009,.033,.093),tt(i,t,r*(Vi(l)+.012),c,l,.039,.032,.185,.014),tt(i,pt,r*(Vi(l)+.031),c+.006,l,.004,.006,.158,.002)}yt(i,t,[a(-1.046,.196,.022),a(-.92,.187,-.006),a(.94,.187,-.006),a(1.054,.196,.024)],.027),yt(i,pt,[a(-1.01,.224,.002),a(0,.217,.003),a(1.01,.224,.002)],.005)}for(let r of wt){let o=n.filter(a=>r<0?a<=Ga:a>=Sf);Kt(i,t,o.map(a=>ee(32,l=>{let c=l*2-1;return[c*Tf(a),Xn(a)+gh(c),a]})));for(let a of wt)yt(i,ft,o.map(l=>{let c=a*(r<0?ye(.65,.885,(l+mr)/(Ga+mr)):.71);return[Tf(l)*c,Xn(l)+gh(c)+.001,l]}),.0032)}B(i,ft,0,.157,0,1.4,.035,4.31)}function dy(i,t,e){let n=o=>[.699+.016*Math.sin(Math.PI*o),1.396+.048*Math.sin(Math.PI*o)-.018*o,ye(-.305,.786,o)],s=(o,a,l)=>{let c=a?Sf:Ga,[h,u,f]=n(+a),d=Math.sin(Math.PI*l);return[o*(ye(Tf(c),h,l)+.027*d),ye(Xn(c),u,l)+.037*d,ye(c,f,l)+(a?.055:-.039)*d]},r=(o,a)=>[a*o[0],o[1]+gh(a),o[2]];Kt(i,e,ee(24,o=>ee(32,a=>r(n(o),a*2-1))));for(let o of[!1,!0]){let a=(l,c)=>{let h=r(s(1,o,c),l);return h[2]+=(o?1:-1)*.072*(1-l*l)*Math.sin(Math.PI*c),h};Kt(t,pr,ee(16,l=>ee(32,c=>a(c*2-1,ye(.057,.956,l)))));for(let[l,c]of[[0,.057],[.956,1]])Kt(i,ct,[l,c].map(h=>ee(32,u=>a(u*2-1,h))));if(o)for(let l=1;l<12;l++)yt(i,ct,ee(12,c=>a(c*1.8-.9,l/13)),9e-4);else for(let l of[-.36,.35])yt(i,ct,[[l-.322,.931,-1.15],[l,.946,-1.162],[l+.301,.946,-1.151]],.008)}for(let o of wt){let a=ee(24,c=>{let[h,u,f]=s(o,!1,c),[d,p,x]=s(o,!0,c),m=M=>{let S=(M-f)/(x-f);return[ye(h,d,S)+o*.013*Math.sin(S*Math.PI),ye(u,p,S)+.016*Math.sin(S*Math.PI)*Math.sin(c*Math.PI),M]},g=f+.07+.044*c**6+.048*(1-c)**12,y=x-.32+.089*c-.09*c**6-.064*(1-c)**9,_=.156-.078*c;return[m(f),m(g),m(_-.063),m(_+.063),m(y-.237*(1-c)-.029),m(y-.237*(1-c)),m(y),m(x)]});for(let c=0;c<7;c++)Kt(i,c===0||c===6?e:c===2||c===4?ct:pr,a.map(u=>u.slice(c,c+2)));for(let c of[0,7])yt(i,e,a.map(h=>h[c]),c?.024:.018);for(let c of[1,6])yt(i,ct,a.map(h=>h[c]),.016),yt(i,pt,a.map(h=>[h[c][0]+o*.014,...h[c].slice(1)]),.007);let l=ee(16,c=>{let[h,u,f]=n(c);return[o*h,u,f]});yt(i,e,l,.023);for(let c of[a[0].slice(1,7),a.at(-1).slice(1,7)])yt(i,ct,c,.016),yt(i,pt,c.map(([h,u,f])=>[h+o*.014,u,f]),.007);yt(i,ct,[[o*.815,.917,-.845],[o*.886,.954,-.849],[o*.989,.973,-.85]],.03),Yt(i,ct,o*.982,.993,-.85,.13,.066,.091),Yt(i,e,o*.982,1.009,-.859,.129,.061,.088),yt(i,Be,[[o*.923,.989,-.936],[o*1.038,.987,-.938],[o*1.101,.989,-.893]],.008),Yt(i,pt,o*.982,.993,-.785,.106,.052,.024)}}function py(i,t,e,n){let s=e>0,r=mr*e,o=Xn(r),a=Vi(r),l=d=>.289*Math.sqrt(Math.max(0,1-Math.abs(d)**4)),c=(d,p,x=0)=>{let g=.067*mh((p-o+.098)/.098)**2+.022*mh((.32-p)/.16);return[(a-g+x)*d,p,r+e*(l(d)*(1-.045*Math.cos(p*13))+x)]},h=ee(56,d=>Math.sin((d-.5)*Math.PI));Kt(i,t,h.map(d=>[.16,.192,.218,.27,.322,.391,.427,.476,o-.097,o-.066,o-.036,o].map(p=>c(d,p))));let u=(d,p)=>[d*(a-.067),o+gh(d)-.034*p*p,r+e*l(d)*p*(1-.045*Math.cos(o*13))];Kt(i,t,h.map(d=>ee(10,p=>u(d,p)))),Kt(i,t,h.map(d=>[u(d,1),c(d,o)]));let f=(d,p,x,m,g,y)=>Kt(i,d,ee(30,_=>{let M=ye(p,x,_);return[c(M,m,y),c(M,g,y)]}));if(f(ft,-.987,.987,.151,.203,.005),s){f(pt,-.539,.539,.645,.658,.02),f(pt,-.922,.922,.272,.283,.014);for(let d of wt)f(Wn,d*.597,d*.875,.345,.382,.022);hs(i,0,.791,2.446,.064),pe(i,"P A S S A T","#eceff3","transparent",-.501,.625,2.423,.198,.032),tt(i,ft,0,.526,2.432,.355,.185,.031,.014),tt(i,pt,0,.526,2.449,.319,.161,.009,.004),Ut(i,new Me(.315,.156),new Vt({map:my()}),0,.526,2.454);for(let d of[-.648,-.547])It(i,pt,d,.178,2.345,.046,.142),It(i,ft,d,.178,2.419,.037,.006);yt(i,ft,[c(-.584,.94,.007),c(-.57,.703,.009),c(-.519,.438,.011),c(-.412,.419,.01),c(0,.418,.01),c(.412,.419,.01),c(.519,.438,.011),c(.57,.703,.009),c(.584,.94,.007)],.004,48)}else{f(ct,-.564,.564,.549,.765,.009);for(let d=0;d<10;d++)f(ft,-.56,.56,.558+d*.021,.566+d*.021,.014);for(let d of[.554,.627,.697,.758])f(pt,-.566,.566,d,d+.015,.021);f(ft,-.864,.864,.231,.403,.013);for(let d=0;d<5;d++)f(ct,-.848,.848,.249+d*.031,.258+d*.031,.018);f(pt,-.845,.845,.391,.401,.026);for(let d of wt){f(t,d*.504,d*.569,.224,.408,.03);let[p,x,m]=c(d*.711,.315,.023),g=se(i,"Fog lamp");g.position.set(p,x,m),g.rotation.y=Math.PI-d*.323,It(g,ct,0,0,0,.076,.025),It(g,Be,0,0,.013,.046,.008),Fp(g)}hs(i,0,.659,-2.453,.092,Math.PI)}for(let d of wt){let x=function(m,g,y,_,M,S){Kt(i,m,ee(28,A=>[_,M].map(b=>p(ye(g,y,A),b,S))))},p=(m,g,y)=>{let _=s?.376+.624*m:.55+.45*m,M=s?.903-.043*m+.014*Math.sin(Math.PI*m):.766+.013*Math.sin(m*Math.PI)-.025*m,S=s?.745-.061*Math.sin(m*Math.PI)+.009*m:.554+.084*m**1.7;return c(d*_,ye(S,M,g),y)};if(x(ft,0,1,-.05,1.04,.015),x(s?Wn:Be,.008,.995,0,1,.019),s){x(n,.025,.974,.54,.925,.022),x(Be,.033,.531,.18,.428,.023),x(Wn,.04,.49,.27,.29,.025),x(ft,.303,.311,.01,.99,.026);for(let m=0;m<3;m++)x(Wn,.038,.943,.58+m*.119,.61+m*.119,.026)}else{x(ct,.024,.855,.115,.88,.023);for(let m of[.195,.563]){let g=p(m,.495,.029),y=se(i,"Headlamp");y.position.set(...g),y.rotation.y=Math.PI-d*(m<.3?.206:.44);let _=m<.3?.065:.061;It(y,Be,0,0,0,_,.022),It(y,xe,0,0,.012,_*.83,.004);for(let M=0;M<18;M++){let S=M*Math.PI/9;B(y,Be,Math.sin(S)*_*.574,Math.cos(S)*_*.574,.015,_*.134,_*.609,.003).rotation.set(.17,.12,-S)}It(y,ct,0,0,.018,_*.338,.006),Yt(y,ri,0,0,.023,_*.25,_*.25,.012),Fp(y,_)}x(hy,.837,.994,.095,.76,.025),x(ri,.018,.855,.045,.113,.031),x(pt,0,.994,.926,1,.028)}}}function my(){let i=Bt(1024,512,(t,e,n)=>{let s=t.createLinearGradient(0,0,e,n);s.addColorStop(0,"#050609"),s.addColorStop(.76,"#202124"),s.addColorStop(1,"#101113"),t.fillStyle=s,t.fillRect(0,0,e,n),t.lineWidth=5,t.strokeStyle="#adb2b4",t.beginPath(),t.roundRect(4,4,e-8,n-8,21),t.stroke(),t.beginPath();for(let o=0;o<700;o++){let[a,l]=Na(Ae*o/700);t.lineTo(35+l*.221,111+(1280-a)*.221)}t.closePath(),t.lineJoin="round",t.lineWidth=7,t.strokeStyle="#ffffff",t.stroke();function r(o,a,l,c,h){t.save(),t.font="bold 160px Arial",t.textAlign="center";let u=t.measureText(o);t.translate(a,l),t.scale(c/u.width,h/u.actualBoundingBoxAscent),t.fillStyle="#030407",t.fillText(o,-4,4),t.fillStyle="#abafb3",t.fillText(o,1,2),t.fillStyle="#ffffff",t.fillText(o,0,0),t.restore()}r("WISCONSIN",512,94,528,63),r("HURYDW",629,373,708,243),r("ROAD AMERICA",512,478,492,47);for(let o of[210,814])for(let a of[54,458]){let l=t.createRadialGradient(o-4,a-6,2,o,a,17);l.addColorStop(0,"#f1f1ef"),l.addColorStop(.62,"#93969a"),l.addColorStop(1,"#0b0d10"),t.fillStyle=l,t.beginPath(),t.arc(o,a,17,0,Math.PI*2),t.fill(),t.fillStyle="#575757",t.fillRect(o-7,a-2,14,4)}});return i.name="Wisconsin Road America HURYDW",i}function Fp(i,t=.053){Ut(i,new is(t,.005,6,32),pt,0,0,.016)}function Bp(i,t=!0){let e=new ce;e.name="2013 Passat SE";let n=se(e,"Bodywork"),s=se(e,"Glass"),r=ue("Black pearl",i.color,.255,.69,{clearcoat:1,clearcoatRoughness:.107}),o=ue("Stop lamps",11337744,.17,.23,{emissive:5701893,clearcoat:1}),a=Ut(e,new Me(2.57,5.92),uy,0,.02,0);a.name="Ground shadow",a.rotation.x=-Math.PI/2,fy(n,r),dy(n,s,r);for(let h of wt)py(n,r,h,o);let l=wt.flatMap(h=>wt.map(u=>Np(e,h,u*i.base/2)));for(let h of n.children)h.isGroup&&Gt(h);Gt(n);let c=Ip(e,i,t,o);return{root:e,wheels:l,hide:[s],dash:c,brake(h){o.emissive.setHex(h?16715792:5701893)}}}var bn=1382432,Ln=12174282,zp=4211530,Op=new Rn({color:2308425,roughness:.21,metalness:.22,side:De}),gy=new Vt({transparent:!0,depthWrite:!1,map:Bt(128,256,i=>{i.filter="blur(7px)",i.fillStyle="#000c",i.fillRect(14,19,100,218)})});function Ls(i,t,e,n,s,r,o,a,l){return Ut(i,new yo(r,o,a,2,l),Ai(t),e,n,s)}function xy(i,t,e,n,s){let r=new ce,o=Math.sign(t);i.add(r),r.position.set(t,n,e);let a=(c,h,u,f)=>Nt(r,c,[o*f,0,0],[o*(f+u),0,0],h),l=Ut(r,new Mi([[0,-.11],[n*.86,-.11],[n,-.086],[n,.086],[n*.93,.108],[n*.75,.116],[0,.11]].map(([c,h])=>new _t(c,h)),40),Ai(1250328));l.rotation.z=Math.PI/2,a(Ln,n*.69,.014,.108),a(bn,n*.6,.01,.122),a(Ln,n*.18,.025,.132);for(let c=0;c<s;c++){let h=c*2*Math.PI/s;B(r,Ln,o*.14,Math.cos(h)*n*.34,Math.sin(h)*n*.34,.018,n*.56,.042).rotation.x=h}return Gt(r),r}var _y={passat:[.76,.91,1.01,-1.17,1.72,-.31,.88,.772,.155,.22],atlas:[1.02,1.13,1.17,-1.26,2.37,-.5,2.04,.865,.108,.32],odyssey:[.78,1.01,1.11,-1.68,2.46,-.62,2.12,.846,.185,.16],element:[.89,1.02,1.02,-1.1,2.08,-.62,1.95,.914,.103,.42],camry:[.65,.84,.93,-1.15,1.62,-.33,.79,.761,.202,.16],tempo:[.63,.79,.85,-1.07,1.54,-.38,.78,.795,.165,.52],prizm:[.624,.77,.84,-1.013,1.44,-.384,.725,.784,.146,.117],crown:[.81,.86,.89,-1.07,1.43,-.55,.97,.873,.068,.18]},qn=(i,t,e)=>i+(t-i)*e;function Cn(i,t,e){let n=new we,s=[],r=e[0].length;for(let o=1;o<e.length;o++)for(let a=1;a<r;a++){let l=o*r+a;s.push(l-r-1,l-r,l,l,l-1,l-r-1)}return n.setAttribute("position",new he(e.flat(2),3)),n.setIndex(s),n.computeVertexNormals(),Ut(i,n,t)}var us=(i,t)=>Array.from({length:i+1},(e,n)=>t(n/i));function Ha(i,t=.42,e=.12){return new Rn({color:i,roughness:t,metalness:e,side:De})}var gr=Ha(bn),xh=Ha(zp),yy=Ha(12109520,.16,.4),vy=Ha(16418074),xr=new Vt({color:16120575,side:De});function Wa(i,t=!0){if(i.id==="passat")return Bp(i,t);if(t)return Up(i);let{id:e,name:n,width:s,height:r,base:o,radius:a}=i,l=s/2,c=i.length/2,h=e==="element",u=e==="atlas",f=e==="odyssey",d=e==="camry",p=e==="tempo",x=e==="crown",m=p||x,g=e==="passat",y=r>1.6,_=Ha(i.color,.24,.31),M=new ce,S=new ce,A=new ce,b=[];M.add(S,A);let[w,v,T,R,L,D,N,V,O,F]=_y[e],k=l*V,Y=y?.237:.164,it=q=>qn(v,T,(q-R)/(c-R)),ot=q=>q<R?qn(v,w,((R-q)/(R+c))**(x?1.2:1.8)):it(q),ut=q=>l-O*Math.max(0,1-(c-Math.abs(q))/(x?.23:.52))**2,At=a+.049,Ot=q=>Math.sqrt(Math.max(0,At**2-(Math.abs(q)-o/2)**2)),Zt=q=>Math.abs(Math.abs(q)-o/2)>At?Y:a+Ot(q);Ut(M,new Me(s+.63,i.length+.95),gy,0,.022,0).rotation.x=-Math.PI/2,B(S,bn,0,Y+.025,0,s-.56,.08,i.length-.14);let nt=new Set([...us(44,q=>qn(-c,c,q)),R,L,-c,c]);for(let q of[-o/2,o/2]){for(let et of us(24,W=>At*Math.cos(W*Math.PI)))nt.add(q+et);for(let et of[-1,1])nt.add(q+et*(At+.012))}let rt=[...nt].sort((q,et)=>q-et);for(let q of[-1,1]){let et=(Z,Ht,vt)=>[q*(ut(Z)-Ht),vt,Z],W=rt.map(Z=>{let Ht=Zt(Z),vt=ot(Z),I=vt-(x?.044:.083);return[et(Z,.25,Ht),et(Z,.017,Ht),et(Z,.006,qn(Ht,I,.17)),et(Z,.014,qn(Ht,I,.58)),et(Z,0,I),et(Z,.015,vt-.034),et(Z,.059,vt)]});Cn(S,gr,W.map(Z=>Z.slice(0,2))),Cn(S,h?xh:_,W.map(Z=>Z.slice(1,4))),Cn(S,_,W.map(Z=>Z.slice(3))),Cn(S,gr,rt.map(Z=>[et(Z,.25,Y),et(Z,.25,Zt(Z))]));for(let Z of[-o/2,o/2]){let Ht=h?.085:u?.047:.023;Cn(S,h?xh:u?gr:_,us(28,vt=>{let I=vt*Math.PI;return[[0,.016],[.4,-.014],[1,.011]].map(([E,G])=>et(Z+(At+Ht*E)*Math.cos(I),G,a+(At+Ht*E)*Math.sin(I)))})),b.push(xy(M,q*(l-.125),Z,a,x?16:p?8:u?10:d?7:5))}let $=m?.54:y?.39:.32;Cn(S,h?xh:m||u?gr:_,rt.filter(Z=>Math.abs(Z)<o/2-At).map(Z=>[et(Z,.013,$-.04),et(Z,-.006,$),et(Z,.012,$+.032)]));for(let Z of[R+.23,F,...p?[]:[o/2-.32]]){let Ht=Math.abs(Z)>o/2-At?a+Ot(Z):Y+.07;Cn(S,gr,[[Z-.005,Z+.005].map(vt=>et(vt,-.002,Ht)),[Z-.005,Z+.005].map(vt=>et(vt,-.002,it(Z)-.061))])}for(let Z of p?[F-.16]:[F-.16,f?F+.17:o/2-.49])Yt(S,bn,q*(l-.008),it(Z)-.135,Z,.017,.031,.102),Ls(S,m||f?Ln:_,q*l,it(Z)-.126,Z,.039,.029,.169,.014);f&&B(S,bn,q*(l-.005),.952,1.61,.012,.026,.92);let Ct=R+(f?.59:.34),ht=it(Ct);Nt(S,bn,[q*(l-.088),ht,Ct],[q*(l+.075),ht+.094,Ct],.029),Yt(S,h||m?bn:_,q*(l+.099),ht+.099,Ct,.134,.069,.092),Yt(S,Ln,q*(l+.099),ht+.099,Ct+.057,.111,.051,.039)}let Et=q=>(1-q*q)*(x?.016:.038);for(let q of[-1,1]){let et=q>0;Cn(S,_,rt.filter(W=>et?W>=L:W<=R).map(W=>us(16,$=>{let Ct=2*$-1;return[Ct*(ut(W)-.059),ot(W)+Et(Ct),W]})))}let jt=[0,.055,.27,.55,.78,.9,.96,1],Rt=r-.054,te=(q,et,W)=>{let $=qn(et?L:R,et?N:D,W)+(et?1:-1)*Math.sin(W*Math.PI)*(y?.044:.087);return[q*qn(ut(et?L:R)-.059,k,W),qn(it(et?L:R),Rt,W),$]};for(let q of[!1,!0]){let et=jt.map(W=>us(16,$=>{let Ct=2*$-1,[ht,Z,Ht]=te(1,q,W);return[Ct*ht,Z+Et(Ct),Ht+(q?1:-1)*(1-Ct*Ct)*Math.sin(Math.PI*W)*.071]}));Cn(A,Op,et),Cn(A,_,et.slice(-2).map(W=>W.map(([$,Ct,ht])=>[$,Ct,ht+(q?.003:-.003)])))}Cn(A,_,us(12,q=>us(16,et=>{let W=2*et-1;return[k*W,Rt+Et(W)+Math.sin(q*Math.PI)*(r-Rt-Et(0)),qn(D,N,q)]})));for(let q of[-1,1]){let et=jt.map($=>{let[Ct,ht,Z]=te(q,!1,$),[,Ht,vt]=te(q,!0,$),I=(st,Q=0)=>[Ct+q*Q,qn(ht,Ht,(st-Z)/(vt-Z)),st],E=F-.068*$,G=y?qn(L-.22,N-.13,$):qn(L-.46,N-.16,$),J=[I(Z),I(Z+.069),I(E-.048),I(E+.048)];if(y||x){let st=h?1.05:x?.71:1.27;J.push(I(st-.04),I(st+.04))}return J.push(I(Math.max(J.at(-1)[2]+.035,G)),I(vt)),J});for(let $=1;$<et[0].length;$++){let Ct=$===1||$===et[0].length-1;Cn(A,Ct?_:$%2?gr:Op,et.map(ht=>ht.slice($-1,$+1)))}let W=h||p?bn:Ln;for(let $ of[et[0],et.at(-1)])Nt(A,W,$[0],$.at(-1),.012);for(let $=1;$<jt.length;$++)for(let Ct of[0,-1])Nt(A,_,et[$-1].at(Ct),et[$].at(Ct),.019);if(u||f){Nt(A,bn,[q*(k-.09),r+.037,D+.1],[q*(k-.09),r+.037,N-.11],.024);for(let $ of[D+.13,N-.14])B(A,bn,q*(k-.09),r,$,.058,.107,.085)}}let ke=new Vt({color:9965852,side:De});for(let q of[-1,1]){let et=q>0,W=et?T:w,$=ut(c),Ct=(vt,I,E=0)=>[vt,I,q*(c+E)];Cn(S,_,us(16,vt=>{let I=2*vt-1;return[Ct(I*($-.017),Y),Ct(I*$,W-(x?.044:.083)),Ct(I*($-.015),W-.034),Ct(I*($-.059),W+Et(I))]}));let ht=Y+(x?.21:.134);if(!x)for(let vt of[-1,1])Cn(S,h?xh:_,us(10,I=>{let E=c-.38*I,G=ut(E),J=ht;return[[vt*(G-.012),J-.115,q*E],[vt*(G+.012),J-.079,q*E],[vt*(G+.013),J+.082,q*E],[vt*(G-.008),J+.129,q*E]]}));if(Ls(S,x?Ln:h?zp:_,0,ht,q*(c-.112),s-O*.68,x?.141:.247,.327,Math.min(.119,O*.76)),(m||h)&&Ls(S,bn,0,ht,q*(c-.062),s-O*.58,.052,.246,.024),!et){let vt=x?.258:u?.267:h?.205:p?.059:f?.118:.149,I=$*(x?.92:u?1.17:f?.86:d?.73:.98),E=W-.127;if(Ls(S,bn,0,E,-c-.007,I,vt,.043,.02),x){for(let J=-10;J<=10;J++)B(S,Ln,J*.041,E,-c-.033,.012,vt,.015);Nt(S,Ln,[0,W,-c+.11],[0,W+.105,-c+.11],.01)}let G=x?2:u?3:g?4:1;for(let J=0;J<G;J++)B(S,Ln,0,E+vt*(G===1?.32:J/(G-1)-.5),-c-.035,I,u||f?.036:.014,.012);Ls(S,bn,0,ht,-c-.05,s*(g?.79:d?.52:.64),u?.144:.088,.031,.015);for(let J of[-1,1])B(S,Ln,0,ht+J*.017,-c-.068,s*.46,.005,.01)}for(let vt of[-1,1]){let I=et?h?.83:d?.31:f?.38:u?.39:p?.32:.45:u?.585:d?.37:f?.435:.49,E=et?f?.22:p?.119:.165:u||h||x?.174:d?.104:.126,G=x||h||u||p?0:d||f?.065:.03,J=x?.075:g||d?.33:.218,st=(Q,kt,Mt,Wt)=>{let Jt=[[I*$,0,0],[$-.04,0,.75],[$+.009,.043,.87],[ut(c-J)+.004,J,1]];Cn(S,Q,Jt.map(([mt,Pt,re])=>[kt,Mt].map($t=>[vt*(mt+Wt*re),W-.054+G*(re-.6)-E*$t*(re===1?.58:1),q*(c-Pt+Wt)])))};if(st(gr,-.069,1.07,.009),st(et?ke:yy,0,1,.014),et&&u?(st(xr,.24,.38,.018),st(xr,.62,.73,.018)):et&&f?st(xr,.14,.48,.018):!et&&g?st(xr,.72,.82,.018):st(et?xr:vy,et?.56:.88,et?.73:1,.018),et){if(h){let Q=te(vt,!0,.03),kt=te(vt,!0,.91);Nt(A,ke,Q,kt,.071),Nt(A,xr,te(vt,!0,.35),te(vt,!0,.48),.073)}if(x)for(let Q of[.55,.7,.85])B(S,Ln,vt*$*Q,W-.135,c+.024,.012,.171,.016);(u||vt<0)&&Nt(S,bn,[vt*l*.6,Y,.95*c],[vt*l*.6,Y,c+.052],.046),B(S,11733261,vt*l*.66,ht,c+.054,.16,.026,.013)}else for(let Q of[.24,.68]){let kt=vt*$*qn(I,.95,Q);Ls(S,xr,kt,W-.109+G*(Q-.6),-c-.022,$*(1-I)*.344,E*.49,.025,.012)}}let Z=u||g?"VW":h||f?"H":m?"Ford":"T",Ht=W-.123;Yt(S,Ln,0,Ht,q*(c+.046),.076,.055,.019),pe(S,Z,"#15171a","transparent",0,Ht,q*(c+.067),.108,.064).rotation.y=et?0:Math.PI}(u||f||g)&&Ls(S,Ln,0,T-.202,c+.027,ut(c)*(u?1.84:.95),u?.035:.017,.023,.008),(p||d)&&B(S,ke,0,T-.11,c+.008,ut(c)*.94,.083,.037),y&&(Ls(A,_,0,Rt+.009,N+.063,k*2,.059,.19,.025),Nt(A,bn,[0,T+.065,L+.047],[.47,T+.104,L+.033],.014)),B(A,ke,0,Rt-.021,N+.065,.35,.024,.026);let P=T-.314;return B(S,bn,0,P,c+.059,.395,.18,.025),pe(S,i.plate||"WI  "+i.year,"#18253c","#f5f5ef",0,P,c+.074,.36,.146),pe(S,n.split(" ").slice(1).join(" ").toUpperCase(),"#ffffff","transparent",-.46,T-.25,c+.018,x?.48:.259,.046),Gt(S),Gt(A),{root:M,wheels:b,hide:[A],brake(q){ke.color.setHex(q?16724004:8918048)}}}var Gi=14337706,Ii=11704448,Ao=16772305,Hi=3157810,_h=15308089,yh=new Vt({color:16772543}),kp=new Vt({color:14808063});function My(i,t){let e=(n,s,r,o,a,l)=>B(i,l,n,a/2,s,r,a,o);for(let[n,s,r,o]of sf)e(n,s,r,o,5.5,Math.abs(n)<5?Gi:Ii);B(i,Ii,-11,5.925,-28,114,.85,48),B(i,Ii,-11,7.275,-38,114,1.85,28);for(let n of[-1,1])for(let s=0;s<5;s++){if(s===1)continue;let r=n>0?46.05:-72.55,o=-6-s*10;B(i,Gi,r,n>0?3.15:5,o,.24,n>0?6.3:10,1.05),s!==0&&(B(i,Hi,r+n*.16,1.28,o-3,.15,2.55,2.35),B(i,Ao,r+n*.34,2.73,o-3,.53,.14,2.66))}for(let n=0;n<8;n++){let s=40-n*13;B(i,Gi,s,4,-52.12,.73,8,.34),B(i,Hi,s-3,1.36,-52.08,2.5,2.72,.18),B(i,Ao,s-3,2.86,-52.29,2.8,.18,.62)}B(i,11439475,-61,8.75,-27,23,6.5,54),B(i,Gi,-41,6.8,-27,14,2.6,44);for(let n=0;n<4;n++)B(i,Gi,0,4+n*.48,-3.96,29,.14,.1);B(i,Gi,0,7.65,-2,10,7.9,5),B(i,Ao,0,11.62,-2,10.2,.22,5.2);for(let n of[-1,1]){let s=n*24;e(s,-3,20,4,8.1,Gi),B(i,Ao,s,8.1,-3,20.2,.22,4.1);for(let r=-1;r<=1;r++){let o=s+r*6.4;B(i,9465689,o,4,-.94,5.45,6.3,.17),B(i,Gi,o,4,-.83,4.77,5.6,.14),B(i,13138754,o+2.98,4,-.89,.52,6.35,.24),B(i,yh,o+2.98,4,-.7,.2,1.2,.22)}pe(i,n<0?"Take Five":"ZAFFIRO\u2019S","#302f32","#ead4ac",s,5.3,.12,4,1.3),n<0&&pe(i,"SuperScreen DLX","#341c21","#d7bfa4",s,7.63,-.64,7,.84),B(i,9451564,s,.53,-.24,13,1,.7);for(let r=0;r<7;r++){let o=s+(r-3)*1.77;B(i,Ao,o,2.2,-.28,1.72,2.5,.54),B(i,Hi,o,2.2,.01,1.43,2.09,.07);let a=t[(n<0?0:7)+r];Ut(i,new Me(1.32,1.98),new Vt({map:a}),o,2.2,.06),Nt(i,Hi,[o,3.6,-.9],[o,3.8,.21],.045),Yt(i,Hi,o,3.77,.21,.18,.09,.18)}for(let r=0;r<3;r++)B(i,Ii,n*4,7+r*1.4,.56,2,.28,.16);for(let r=0;r<6;r++)Yt(i,r%2?6584631:4413483,n*(6+r*1.32),.62,-.9,.95,.48+r%3*.23,1);Nt(i,Ii,[n*4,0,1.6],[n*4,.85,1.6],.56),Yt(i,6320184,n*4,.98,1.6,.66,.4,.66),B(i,yh,n*3.65,2.55,.63,.3,1.2,.22)}for(let n of[-1,1])for(let s=0;s<5;s++){let r=n*(6+s*1.56);B(i,3030336,r,1.69,-3.89,1.49,3.31,.12),B(i,Ii,r,1.44,-3.79,1.51,.065,.1)}B(i,Ao,0,5.28,1.54,13.6,1.72,4.35),B(i,new Vt({color:14908192}),0,5.28,3.75,13.4,1.49,.12);for(let[n,s,r,o,a]of[["MARCUS",10.21,.61,5.6,1.32],["SOUTH",8.78,.61,5.6,1.65],["SHORE",7.4,.61,5.6,1.65],["CINEMA",5.28,3.84,5.7,1.47]]){let l=Bt(768,192,(c,h,u)=>{c.textAlign="center",c.font="900 167px Arial",c.shadowColor="#8c150f",c.shadowBlur=10,c.shadowOffsetY=6,c.fillStyle=n==="CINEMA"?"#fff9e9":"#ff3927",c.fillText(n,h/2,150,h-24)});Ut(i,new Me(o,a),new Vt({map:l,transparent:!0}),0,s,r)}}function by(i,t,e){let n=new Rn({color:4474193}),s=ls.map(({kind:r,x:o,z:a,radius:l,height:c})=>{let h=new ce,u=[],f=[],d=r==="lot"?0:.12;if(i.add(h),h.position.set(o,d,a),Nt(h,Hi,[0,0,0],[0,c-d,0],r==="sign"?l:.09),r==="sign"){let p=pe(h,"\u267F","white","#153675",0,2.6,.09,.48,.68);p.material.side=De}else if(r==="globe")Nt(h,Hi,[0,0,0],[0,.82,0],l),u.push(Yt(h,yh,0,6.01,0,.35,.49,.35)),Yt(h,Hi,0,6.5,0,.1,.12,.1),f.push(t(o,6.13,a+.36,5,16760690));else{Nt(h,Ii,[0,0,0],[0,.92,0],l),B(h,Hi,0,11,0,2.7,.1,.1);for(let p of[-1,1])B(h,Hi,p*1.18,11,0,.75,.27,.52),u.push(B(h,kp,p*1.18,10.84,0,.72,.07,.5)),f.push(t(o+p*1.18,10.78,a,5,12311551))}return{pivot:h,bulbs:u,glows:f,base:d,down:!1}});return({fallen:r})=>{let o=!1;s.forEach((a,l)=>{let{pivot:c,bulbs:h,glows:u,base:f,down:d}=a,p=r[l],{kind:x,radius:m}=ls[l];if(!d&&!p)return;if(d!==!!p&&(a.down=!!p,h.length)){for(let _ of h)_.material=p?n:x==="lot"?kp:yh;for(let _ of u)_.visible=!p;o=!0}let g=p?.tilt??0,y=p?.angle??0;if(c.quaternion.setFromAxisAngle(new U(Math.cos(y),0,-Math.sin(y)),g),x==="lot"){let _=Math.atan2(Math.sin(2*y),Math.cos(2*y))/2;c.rotateY(_*g/(Math.PI/2))}c.position.y=f+Math.sin(g)*(x==="globe"?.35:m)}),o&&e(r)}}function Vp(i){let t=yp(i),e=Mp(i),n=new ce,s=He(712);i.add(n),B(n,7833670,0,-.3,0,1800,.45,1800);let r=Bt(512,512,(p,x,m)=>{p.fillStyle="#898681",p.fillRect(0,0,x,m);for(let g=0;g<62e3;g++)p.fillStyle=g%2?"#241f2530":"#fff6e42a",p.fillRect(s()*x,s()*m,2,2);for(let g=0;g<13;g++){let y=s()*x,_=s()*m;p.strokeStyle="#39333088",p.lineWidth=1+s()*2,p.beginPath(),p.moveTo(y,_);for(let M=0;M<22;M++)p.lineTo(y+=s()*15-6,_+=s()*12-2);p.stroke()}});r.wrapS=r.wrapT=_n,r.repeat.set(1/18,1/18);let o=new to(as.map(([p,x])=>new _t(p,-x)));Ut(n,new Ma(o),new ti({map:r})).rotation.x=-Math.PI/2;let a=15657178,l=new Vt({map:Bt(256,128,p=>{p.filter="blur(7px)",p.fillStyle="#241e1acc",p.fillRect(9,9,238,110)}),transparent:!0,depthWrite:!1});function c(p,x,m,g,y){Ut(n,new Me(g,y),l,p,x,m).rotation.x=-Math.PI/2}c(.85,.137,1.68,15,4.4);for(let p of[-1,1])c(p*24,.122,.95,16,2.65),c(p*5.6,.136,5,1.02,.87),c(p*10,.122,0,9,3);for(let p=0;p<as.length;p++){let[x,m]=as[p],[g,y]=as[(p+1)%as.length];B(n,Ii,(x+g)/2,.06,(m+y)/2,Math.hypot(g-x,y-m),.18,.26).rotation.y=Math.atan2(m-y,g-x)}for(let[p,x,m,g]of Fa)B(n,Ii,p,.055,x,m,.18,g),B(n,8557133,p,.15,x,m-.45,.04,g-.45);for(let p of[-1,1]){B(n,Gi,p*21,.052,1.68,26,.13,5),B(n,_h,p*21,.09,4.22,26,.17,.14);for(let x=0;x<=6;x++)B(n,_h,p*(8+x*4),.006,7.5,.13,.012,6.3);for(let x=0;x<12;x++)B(n,_h,p*(8.83+x*.015),.008,4.8+x*.48,1.8,.012,.094).rotation.y=p*.6}B(n,Gi,0,.06,3,16,.14,6),B(n,_h,0,.07,6,16,.16,.17);for(let p=0;p<5;p++){let x=34+p*18;for(let m=-65.5;m<=26;m+=3)x+6>80-m*.56||Math.abs(m)<5||(B(n,a,m,.004,x,.098,.008,11).rotation.y=-.31)}for(let[p,x,m]of[[-215,-86,-40],[-215,-86,-22],[-215,-86,-4],[-215,-86,14],[-121,-86,76],[-121,-86,94],[-121,-86,112]]){for(let g=p;g<=x;g+=3)B(n,a,g,.004,m,.093,.008,11);B(n,a,(p+x)/2,.005,m,x-p,.01,.1)}for(let[p,x,m,g]of ef){let{root:y}=Wa({...po(m),color:g},!1);y.position.set(p,0,x),y.rotation.y=(m%2?Math.PI:0)+(x>20?-.31:0),i.add(y)}let h=Array.from({length:14},(p,x)=>_p(x));My(n,h);let u=new ce;i.add(u),xp(u,h),Gt(u),i.userData.updateDoors=gp(i);let f=[];function d(p,x){f.push({x:p,z:x,h:6+s()*11,tint:.035+s()*.035})}for(let p=0;p<180;p++)d(s()*340-252,-73-s()*11),d(24-p*.55,78+p*.31+s()*14),d(129+s()*25,s()*360-180);for(let p=0;p<35;p++)d(71+s()*5,s()*102-62);for(let p=0;p<8;p++)d(-110-p*14,35);pf(i,f,()=>0);for(let p of[96,116]){B(n,8618627,p,-.05,0,17,.12,850);for(let x=-200;x<200;x+=11)B(n,a,p,.02,x,.15,.02,4)}for(let p=0;p<4;p++)B(n,Ii,-170-p*38,4,101,32,8,43);return B(n,Ii,-256,5,0,36,10,135),Gt(n),i.userData.updatePosts=by(i,e,vp(n)),t}var Gp=16740352,pn=1119519,wf=4212304;function Hp(i=!1,t=!1,e=16740352){let n=new ce,s=new ce,r=new ce;n.add(s,r);let o=i?.43:.92;for(let l of[-1,1]){let c=l*.135,h=[c,i?.13:.51,i?.25:.042],u=[c,.09,i?-.21:l*.08];Nt(s,pn,[c,o,0],h,.104),Nt(s,pn,h,u,.087),Yt(s,wf,...h,.101,.107,.108),B(s,pn,c,.067,u[2]+.046,.17,.125,.31),B(s,e,c,.044,u[2]+.046,.176,.022,.317)}let a=new ce;a.position.y=o,n.add(a),a.rotation.x=i?.32:.015,Yt(a,pn,0,.209,0,.245,.345,.162),Yt(a,e,0,.36,0,.269,.214,.179),B(a,pn,0,.15,0,.436,.068,.31);for(let l of[-1,1]){let c=[l*.242,.418,0],h=[l*.307,.16,.107],u=[l*.127,.125,.27];if(i&&(h[1]=.237,h[2]=.23,u[1]=.13,u[2]=.44),t&&l===1){r.position.set(...c),a.add(r),Nt(r,e,[0,0,0],[.24,.08,0],.082),Nt(r,pn,[.24,.08,0],[.32,.375,.05],.065),Yt(r,e,.32,.402,.05,.068,.105,.07);continue}Nt(a,e,c,h,.083),Yt(a,e,...c,.089,.089,.092),Nt(a,pn,h,u,.071),Yt(a,pn,...u,.073,.069,.09)}Yt(a,pn,0,.561,0,.126,.12,.12),Yt(a,e,0,.719,.014,.166,.192,.175),Yt(a,pn,0,.724,.052,.17,.115,.168),Yt(a,2576489,0,.743,.082,.151,.065,.145),Yt(a,e,0,.623,.094,.137,.064,.111);for(let l of[-1,1])Yt(a,pn,l*.16,.703,0,.037,.08,.073);return B(a,pn,0,.898,.018,.055,.024,.126),i&&(B(a,wf,0,.114,.5,.285,.13,.28),Nt(a,pn,[0,.11,.55],[0,.11,.79],.056)),Gt(s),Gt(a),Gt(r),{g:n,arm:r,body:a}}function Wp(i,t,e){let n=e.id==="redbull"?1061783:Gp,s=new ce;ur(s,de(Hn,ff)),i.add(s);let r=Hp(!1,!0,n);s.add(r.g);let o=new ce;s.add(o),Nt(o,pn,[0,.1,0],[0,2.16,0],.028),B(o,pn,0,2.22,0,1.17,.81,.07);let a=[(e.number||81)+"  PIT","STOP","GO"].map((u,f)=>pe(o,u,"#fff",["#dc5300","#c91319","#008e46"][f],0,2.22,.04,1.04,.65)),l=new ce;s.add(l),B(l,wf,0,.05,-2.82,.45,.09,.86),Nt(l,pn,[0,.075,-3.07],[.5,1.02,-4.23],.047);for(let u of[-.24,.24])Nt(l,pn,[u-.055,.104,-3],[u+.055,.104,-3],.106);let c=B(l,Gp,0,.08,-2.54,.38,.06,.24),h=t.wheels.map(u=>{let f=Hp(!0,!1,n),d=u.clone(),{x:p,z:x}=u.position,m=Math.sign(p);return f.g.rotation.y=-m*Math.PI/2,s.add(f.g,d),{crew:f,spare:d,wheel:u,x:p,z:x,side:m}});return u=>{if(u.flight){s.visible=!1;return}let f=u.player,d=Vn(f.s)-Hn,p=u.service;if(s.visible=u.inPit&&Math.abs(d)<175,!s.visible){for(let{wheel:y,x:_,z:M}of h)y.position.set(_,y.position.y,M);return}let x=u.serviced?Pe(d/5):0,m=u.serviced?1:Pe((p-3.15)/.85);r.g.position.set(.63+1.96*m,0,-4.4),r.arm.rotation.z=m?1.15:p?.64:Math.sin(u.time*7)*.85+.44,o.position.set(2.58*m,0,-4),a.forEach((y,_)=>y.visible=_===(m>.95?2:p?1:0));let g=Pe((p-.08)/.44)*(1-Pe((p-3.1)/.46));t.root.position.y+=g*.14,c.position.y=.08+g*.14,l.position.x=2.57*Pe((m-.32)/.68),l.position.z=(u.spec.year?2.54-u.spec.length/2:0)-.58*(1-Pe(p/.25)+Pe((p-3.41)/.25));for(let{crew:y,spare:_,wheel:M,x:S,z:A,side:b}of h){let w=Pe((p-.65)/.74),v=u.serviced?1:Pe((p-1.39)/.84),T=Pe((p-2.23)/.78),R=w-T;y.g.position.set(b*(1.64+.58*R+.66*m),0,A+.06),y.body.rotation.x=.32+.19*R-.24*m,M.position.x=S+b*.66*R;let L=1.02*Math.min(v,1-v);M.position.z=A+Math.sign(A)*(v<.5?L:-L),_.position.set(S+b*.66,M.position.y+.14*g,A+Math.sign(A)*(v<.5?L-1.02:1.02-L)),_.rotation.x=v*2.76,_.visible=x<.9}}}var _r=1800,Af=Ae/_r;function qp(i,t,e){let n=Array.from({length:_r},(s,r)=>{let o=Math.abs(de(r*Af).k);return Math.min(i,Math.sqrt(t/(o+1e-4)))});for(let s=_r*2-1;s>=0;s--)n[s%_r]=Math.min(n[s%_r],Math.sqrt(n[(s+1)%_r]**2+Af*2*e));return s=>n[Math.floor(un(s)/Af)%_r]}var Sy=qp(91,54,22),yr=i=>1+[22,32,43,53,63,74,84].filter(t=>i>t).length;function Eo(i){let t=yr(i);return ie((i-[0,22,32,43,53,63,74,84][t-1])/(t===1?22:10),0,1)}function Ds(i){let t=Math.floor(i*1e3);return Math.floor(t/6e4)+":"+String(Math.floor(t/1e3)%60).padStart(2,"0")+"."+String(t%1e3).padStart(3,"0")}function Xp(i,t,e){return{s:i,x:t,pace:e,v:0,side:0,skid:0,slip:0,steer:0,finish:0,braking:!1,wear:0,damage:0,crash:0,cooldown:0,surface:""}}function Yp(i,t,e){i.cooldown>0||(i.impactSide=t,i.cooldown=1.6,i.damage=ie(i.damage+e*.27,0,1),i.wear=ie(i.wear+e*.07,0,1),i.v*=1-.66*e,i.side=-t*Math.min(i.v*.65,3+e*6),i.slip=i.skid=0,i.crash=e>.55?1.35:0)}var Ty={easy:{follow:.9,stability:5,slide:.23},normal:{follow:.6,stability:4.5,slide:.65},hard:{follow:0,stability:0,slide:1}};function wy(i,t){let e=Math.abs(i.x),n=ii(i.s),s=a=>ie(.5+(e-a)/t.width,0,1),r=s(n),o=r&&mo(un(i.s),Math.sign(i.x))?s(11):0;return i.surface=o>.5?"Gravel":r>.5?"Grass":"",{loose:r,gravel:o,grip:1-.48*r-.18*o}}function Ay(i,t,e,n,s,r,o,a,l){let{loose:c,gravel:h}=a,u=(1-.19*i.wear)*a.grip,f=!!r.year,d=i.v,p=(f?12*r.grip+9e-4*d*d:31+.009*d*d)*u,x=t*d*d*Math.cos(l)/ie(1-i.x*t,.75,1.35),m=Math.min(d*d*.42/r.base,f?15:o.follow?37+.004*d*d:40+.009*d*d),g=o.follow*x-o.stability*i.side,y=ie(i.steer*m+g,-m,m),_=p*(n?.92:1),M=ie(y,-_,_),S=i.steer*Math.min(1,d*d*.42/(r.base*_));eh(i,S,e,n,o.slide,s);let A=ie(M+d*i.slip*.85,-p,p),b=Math.max(0,Math.abs(y)-_),w=(c*.35+h*.48)*Math.max(0,d-4);i.v=Math.max(0,d-s*(w+b*.09+Math.abs(i.slip)*d*.24));let v=ie(l+(A-x)*s/Math.max(d,1),-1.24,1.24);i.side=i.v*Math.sin(v),i.x+=i.side*s,i.wear=Math.min(1,i.wear+i.v*s/Ae*(.115+.003*Math.abs(A)+.46*Math.abs(i.slip)+.014*b+c*.47));let T=Math.sign(i.x),R=Mn(i.s,T)-r.width/2-.12;if(Math.abs(i.x)>R){let L=ie((Math.abs(i.side)+i.v*.23)/22,.09,1);Yp(i,T,L),i.x=T*(R-.08),i.side*T>0&&(i.side=0)}}var vh=class{constructor(t,e=dn,n="normal"){this.brokenMarkers=new Map,this.difficulty=n,this.spec=e,this.target=e.year?qp(e.top*.94,11*e.grip,11*e.braking):Sy,this.race=t,this.pitRequested=!1,this.inPit=!1,this.service=0,this.serviced=!1,this.stops=0,this.player=Xp(t?-64:0,t?lr:0,1),this.bots=t?Array.from({length:7},(s,r)=>Xp(-(r+1)*8,r%2?lr:-lr,.962-r*.024)):[],this.time=0,this.splits=[],this.lapStart=0,this.last=0,this.flash=""}togglePit(){this.inPit||(this.pitRequested=!this.pitRequested)}get rank(){return this.bots.filter(t=>this.ended?t.finish&&t.finish<this.player.finish:t.s>this.player.s).length+1}get lap(){return this.splits.length+1}get ended(){return!!this.player.finish}update(t,e){if(this.ended)return;this.time+=t;let n=this.player,s=n.s,r=this.spec,o=!!r.year,{k:a,dir:l}=de(n.s),c=e.gas&&!e.brake,h=Vn(n.s);n.cooldown=Math.max(0,n.cooldown-t),n.crash=Math.max(0,n.crash-t),Tp(this,h),n.braking=!!e.brake;let u=this.inPit?{grip:1}:wy(n,r),f=Math.asin(ie(n.side/Math.max(n.v,.1),-.95,.95)),d=(.65+.35*u.grip)*r.power*(1-.79*(n.v/r.top)**2)*(1-.32*n.damage),p=u.grip*(o?13*r.braking:30+5*n.v/93)*(1-.22*n.wear),x=n.crash?-12:c?d:e.brake?-p:o?-1.15-n.v*.02:-3.7-n.v*.035;n.v=ie(n.v+(x-l.y*10)*t,0,r.top*(1-.195*n.damage)),n.steer+=((n.crash?0:e.steer)-n.steer)*(1-Math.exp(-t*9)),this.inPit?(n.surface="",n.slip=n.skid=0,wp(this,h,t)):Ay(n,a,c,e.brake,t,r,Ty[this.difficulty],u,f);let m=this.inPit?n.v:Math.sqrt(Math.max(0,n.v*n.v-n.side*n.side));n.s+=m*t/ie(1-n.x*a,.75,1.35),this.inPit||bp(this);for(let[g,y]of this.bots.entries()){let _=y.s-n.s,M=y.pace+ie(-_*11e-5,-.045,.055),S=this.target(y.s)*M;y.braking=y.v>S+.1;let A=o?r.power*(.91-g*.014-.72*(y.v/r.top)**2):14.1-g*.26-.0012*y.v*y.v;y.v+=ie(S-y.v,-(o?12*r.braking:26)*t,A*t);let b=o?po(g,r):dn,w=ii(y.s)-b.width/2-.07,v=(g%2?2.25:-2.25)+Math.sin(y.s*.01+g*1.1)*.93;for(let D of[n,...this.bots]){if(D===y)continue;let N=D.s-y.s;N>0&&N<19&&Math.abs(D.x-y.x)<2.42&&(v=ie(D.x+(y.x>=D.x?3:-3),-w,w),N<6&&(y.v=Math.min(y.v,D.v)))}y.x+=ie(v-y.x,-3.8*t,3.8*t),y.s+=y.v*t,y.s>=3*Ae&&!y.finish&&(y.finish=this.time-(y.s-3*Ae)/y.v);let T=n.x-y.x,R=un(n.s-y.s+Ae/2)-Ae/2,L=(r.width+b.width)/2+.04;if(!(this.inPit&&h>=-530&&h<=512)&&Math.abs(T)<L-.02&&Math.abs(R)<(r.length+b.length)/2-.16){let D=T<0?-1:1;!this.inPit&&Math.abs(n.v-y.v)>10&&Yp(n,-D,Math.min(1,Math.abs(n.v-y.v)/34)),y.x=ie(y.x-D*(L-Math.abs(T)),-w,w),n.x=y.x+D*L,R<0&&n.v>y.v&&(n.v=Math.max(y.v,n.v-4))}}if(s<0&&n.s>=0&&(this.lapStart=this.time-t*n.s/(n.s-s)),n.s>=this.lap*Ae){let g=this.time-t*(n.s-this.lap*Ae)/(n.s-s);this.last=g-this.lapStart,this.splits.push(this.last),this.lapStart=g,this.race&&this.splits.length===3&&(n.finish=g)}}};var Ue=ue("Carbon composite",1579552,.37,.33),mn=ue("Matte black",658449,.66),li=ue("Titanium",8422801,.27,.75),Ro=ue("Signal yellow",16763909,.23,.27),Us=ue("Racing red",15928370,.24,.25),Ef=ue("Carbon twill",16777215,.39,.36,{map:Bt(256,256,i=>{for(let t=-1;t<65;t++)for(let e=-2;e<64;e++)i.fillStyle=(t+e)%4<2?"#18191e":"#2c3036",i.fillRect(t*4,e*4,4,4)})}),Zp=ue("Slick compound",2236967,.84,0,{map:Bt(256,256,i=>{let t=He(891);for(let e=0;e<256;e++){let n=188+38*t();i.fillStyle="rgb("+n+","+n+","+n+")",i.fillRect(0,e,256,1)}})});function Xa(i,t,e,n,s){i.fillStyle=s,i.beginPath(),i.arc(t,e,n,0,Math.PI*2),i.fill()}function Jp(i,t,e,n){i.save(),i.translate(t,e),i.scale(n,n),Xa(i,0,0,142,"#ffcb00");let s=new Path2D("M-264 7 Q-230 28 -201 -3 L-169 -20 Q-155 -70 -104 -74 L-38 -60 Q12 -78 67 -73 L119 -98 L174 -94 L224 -132 L207 -111 L149 -74 L106 -70 L149 -55 L195 -68 L247 -110 Q298 -104 322 -146 Q322 -106 255 -96 L212 -45 L138 -21 L93 14 L28 24 L-24 13 L-3 46 L-22 81 L-65 119 L-103 119 L-91 100 L-47 60 L-57 40 L-102 61 L-144 67 L-200 45 L-181 25 Q-230 49 -264 7 Z");i.lineWidth=8,i.strokeStyle="#ffd84d",i.stroke(s),i.fillStyle="#ed0035",i.fill(s),i.fillStyle="#ffdf55",i.fillRect(-168,12,14,6),i.restore()}function Rf(i,t,e){let n=i.id==="redbull",s=Bt(1536,512,(r,o,a)=>{r.fillStyle=n?"#1032a0":t?"#ff7100":"#10131a",r.fillRect(0,0,o,a),r.save(),e>0&&(r.translate(o,0),r.scale(-1,1)),n?(r.fillStyle="#081952",r.fill(new Path2D("M0 400 Q430 435 1536 122 L1536 512 H0Z")),r.fillStyle="#ed0036",r.fill(new Path2D("M0 445 Q510 480 1536 137 Q568 506 0 497 Z")),t&&(r.save(),r.translate(608,221),r.scale(1.27,.73),Jp(r,0,0,1.33),r.restore())):(r.fillStyle=t?"#12151b":"#ff7100",r.fill(new Path2D(t?"M0 493 Q613 401 1536 52 V512 H0Z":"M0 0 H1536 V356 Q878 146 0 108Z")),r.strokeStyle="#31dfce",r.lineWidth=10,r.stroke(new Path2D(t?"M0 493 Q613 401 1536 52":"M0 108 Q878 146 1536 356")),t&&(r.save(),r.translate(0,69),r.scale(1,.64),Xa(r,415,185,105,"#e81724"),Xa(r,553,185,105,"#ffbe08"),r.fillStyle="#ff6711",r.beginPath(),r.arc(415,185,105,-.855,.855),r.arc(553,185,105,2.287,3.997),r.fill(),r.restore())),r.restore(),r.textAlign="center",r.textBaseline="middle",r.fillStyle="white",t?(r.font="italic 1000 166px Arial",r.fillStyle=n?"#ffffff":"#12151b",r.fillText(i.number,e<0?1017:519,123)):(r.font=n?"bold 171px Arial":"italic bold 156px Arial",r.fillText(n?"O R A C L E":"McLaren",e<0?542:994,254,749))});return ue(i.team+" graphics",16777215,n?.235:.31,.29,{map:s,clearcoat:n?.98:.58,clearcoatRoughness:.14})}function $p(){let i=Bt(768,768,t=>{t.translate(384,384),t.strokeStyle="#ffcf16",t.lineWidth=6;for(let e of[276,338])t.beginPath(),t.arc(0,0,e,0,Math.PI*2),t.stroke();t.fillStyle="#ffcf16",t.textAlign="center",t.font="italic bold 47px Arial";for(let e of["P I R E L L I","P   Z E R O"]){t.save(),t.rotate(-(e.length-1)*.057);for(let n of e)t.fillText(n,0,-291),t.rotate(.114);t.restore(),t.rotate(Math.PI)}});return new Vt({map:i,transparent:!0,depthWrite:!1})}function Kp(i){let t=i.id==="redbull",e=Bt(384,1536,n=>{n.fillStyle=t?"#1235a8":"#ff7100",n.fillRect(0,0,384,1536),n.fillStyle=t?"#ffca00":"#181a23",n.fill(new Path2D("M0 0 H384 V412 L192 554 L0 412 Z")),n.textAlign="center",n.textBaseline="middle",n.fillStyle=t?"#e60132":"#ff7600",n.font="bold italic 96px Arial",n.fillText(t?"Red Bull":"McLaren",192,270,338),n.fillStyle=t?"#fff":"#13151d",n.font="italic bold 315px Arial",n.fillText(i.number,192,806,350),n.font="bold 96px Arial",n.fillText(t?"ORACLE":"OKX",192,1145,339),t?Jp(n,184,1360,.47):(Xa(n,142,1366,73,"#ec1029"),Xa(n,241,1366,73,"#ffcf11"))});return ue("Nose graphics",16777215,.27,.22,{map:e,clearcoat:.65})}var Ey=Bt(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#fff"),t.addColorStop(.24,"#ff3018bf"),t.addColorStop(1,"#ff000000"),i.fillStyle=t,i.fillRect(0,0,64,64)}),Ry=new Vt({map:Bt(128,256,(i,t,e)=>{i.fillStyle="black",i.filter="blur(6px)",i.fillRect(15,22,98,212)}),transparent:!0,opacity:.68,depthWrite:!1});function Mh(i,t,e,n=!1,s=null){let r=e.map(([c,h,u,f,d])=>new U(h,u,c)),o=new vi(r),a=new vi(e.map(([c,h,u,f,d])=>new U(f,d,c))),l=c=>Math.sign(c)*Math.abs(c)**.72;for(let c of wt){let h=ee((e.length-1)*(n?4:1),x=>{let{x:m,y:g,z:y}=o.getPoint(x),_=a.getPoint(x);return ee(n?18:7,M=>{let S=(M-.5)*Math.PI;return[m+c*_.x*l(Math.cos(S)),g+_.y*l(Math.sin(S)),y]})}),f=Kt(i,s?.(c)||t,h).geometry.attributes.uv,d=e[0][0],p=e.at(-1)[0]-d;for(let x=0;x<h.length;x++)for(let m=0;m<h[0].length;m++){let g=(h[x][m][2]-d)/p,y=m/(h[0].length-1);t.name==="Nose graphics"?f.setXY(x*h[0].length+m,.5-c*Math.min(.5,(1-y)*1.44),g):f.setXY(x*h[0].length+m,c<0?g:1-g,y)}}}var Cy=$p();function Iy(i,t,e,n){let s=e>0,r=s?.411:.323,o=se(i,(t<0?"Left":"Right")+(s?" rear":" front"));o.position.set(t*(1.003-r/2),.37,e);let a=[[0,-.5],[.241,-.5],[.293,-.516],[.334,-.501],[.361,-.449],[.369,-.389],[.37,-.31],[.37,.31],[.369,.389],[.361,.449],[.334,.501],[.293,.516],[.241,.5],[0,.5]];if(Ut(o,new Mi(a.map(([l,c])=>new _t(l,c*r)),n?64:28),Zp).rotation.z=Math.PI/2,n){let l=se(o,"Wheel face");l.rotation.y=t*Math.PI/2,l.position.x=t*r*.5,Ut(l,new va(.247,.337,64),Cy,0,0,r*.021),Se(l,li,0,0,.001,.232,.006),Se(l,Ue,0,0,.003,.213,.013),Nt(l,mn,[0,0,-.004],[0,0,.001],.21);for(let c=0;c<10;c++){let h=c*Math.PI/5;for(let u of[-.05,.05]){let f=B(l,Ue,.133*Math.cos(h+u),.133*Math.sin(h+u),.007,.164,.016,.013);f.rotation.z=h+u*2.8}}Nt(l,li,[0,0,0],[0,0,.021],.063),Nt(l,t<0?Us:Ro,[0,0,.021],[0,0,.028],.042),Nt(l,mn,[0,0,.028],[0,0,.031],.026),Gt(l)}return o}function Co(i,t,e,n,s,r,o,a,l){let c=[[0,0],[.04,.011],[.22,.015],[.58,.011],[1,.002],[.58,-.009],[.22,-.016],[.04,-.01],[0,0]];Kt(i,t,ee(26,h=>{let u=2*h-1;return c.map(([f,d])=>[u*e,s+d+f*o+a*u*u,r+f*n+l*u*u])}))}function Py(i,t,e,n,s,r){for(let o=0;o<3;o++)Co(i,o===1?t:Ue,.965,.236-o*.022,.087+o*.062,-2.77+o*.156,.044+o*.017,.035+o*.02,.078);for(let o of wt){let a=ee(13,l=>{let c=-2.688+l*.617,h=.166+.236*Math.sin(l*Math.PI*.56);return[[o*.969,.085,c],[o*.968,h-.018,c],[o*.956,h,c],[o*.92,h+.012,c]]});if(Kt(i,t,a),s){let l=pe(i,r.number,"#ffffff","transparent",o*.975,.213,-2.31,.215,.148);l.rotation.y=o*Math.PI/2}Kt(i,e,a.map(l=>l.slice(-2))),yt(i,Ue,[[o*.975,.09,-2.693],[o*.984,.077,-2.327],[o*1.012,.084,-2.07]],.015);for(let l=0;l<3;l++){let c=o*(.312+l*.235);yt(i,Ue,[[c,.12,-2.66],[c,.204,-2.47],[c,.296,-2.319]],.008)}Kt(i,Ue,ee(16,l=>{let c=ye(-1.107,1.365,l),h=.706+.182*Math.sin(Math.PI*l)**.47;return[[o*.16,.103,c],[o*h,.104,c],[o*(h+.024),.118,c],[o*(h+.033),.153,c]]})),yt(i,e,[[o*.79,.147,-.96],[o*.902,.16,-.215],[o*.897,.162,.56],[o*.788,.131,1.246]],.009);for(let l=0;l<4;l++){let c=o*(.31+l*.143);yt(i,Ue,[[c,.114,-1.041],[c+.046*o,.209,-.75],[c+.104*o,.116,-.55]],.019)}for(let l of[-1.68,1.65]){for(let c of[.241,.503])for(let h of wt){let u=[o*.183,c+.041*h,l+.475*h],f=[o*.763,c-.034,l];Nt(i,Ue,u,f,.021),s&&Nt(i,Ue,[u[0],u[1],u[2]+.042],[f[0],f[1],l+.029],.016)}Nt(i,li,[o*.188,.611,l+.12],[o*.762,.208,l],.016),Nt(i,mn,[o*.266,.365,l+.02],[o*.769,.36,l],.027),s&&tt(i,Ue,o*.615,.349,l,.098,.214,.239,.042)}if(Kt(i,t,ee(18,l=>{let c=1.935+.565*l,h=.745+.314*l**.59;return[[o*.51,.544+.082*l,c],[o*.553,h-.09,c],[o*.55,h-.03,c],[o*.53,h,c],[o*.477,h+.018,c]]})),yt(i,Ue,[[o*.185,.399,1.973],[o*.176,.797,2.019],[o*.176,.881,2.212]],.025),s){let l=pe(i,n?"FORD":"OKX","#ffffff","transparent",o*.555,.81,2.332,.267,.099);l.rotation.y=o*Math.PI/2}}Co(i,Ue,.527,.244,.494,2.018,.12,.023,.024),Co(i,Ue,.53,.321,.756,1.959,.101,.017,.019),Co(i,t,.53,.209,.859,2.187,.151,.008,.018),Co(i,e,.535,.1,1.014,2.395,.038,.002,.007),tt(i,n?Ue:t,0,.957,2.434,1.055,.192,.061,.03),s&&(pe(i,n?"O R A C L E":"McLaren",n?"#ffffff":"#10131a","transparent",-.088,.958,2.466,.734,.148),pe(i,r.number,"#ffffff","transparent",.391,.958,2.467,.169,.143));for(let o=-4;o<=4;o++){let a=o*.126;Kt(i,Ue,[[[a,.07,1.55],[a,.14,1.55]],[[a,.066,2.349],[a,.278,2.349]]])}Co(i,mn,.561,.73,.099,1.61,.145,0,0),tt(i,Ue,0,.317,2.13,.209,.322,.383,.039),Nt(i,li,[0,.531,1.844],[0,.531,2.287],.073),Nt(i,mn,[0,.531,2.272],[0,.531,2.293],.061)}function Ly(i,t,e,n){let s=t.id==="redbull",r=n?Kp(t):e;Mh(i,r,[[-2.737,0,.164,.069,.056],[-2.686,0,.19,.106,.078],[-2.482,0,.245,.121,.102],[-2.169,0,.341,.146,.124],[-1.738,0,.434,.178,.159],[-1.302,0,.476,.204,.196],[-.996,0,.488,.254,.217],[-.735,0,.492,.326,.235]],n),Yt(i,s?Ro:Ue,0,.164,-2.736,.069,.057,.032),Mh(i,e,[[-.74,0,.492,.326,.235],[-.322,0,.456,.36,.249],[.48,0,.397,.359,.238],[1.36,0,.33,.255,.183],[2.052,0,.312,.144,.121]],n);for(let o of wt){let a=s?-.552:-.467;if(Mh(i,n?mn:e,[[a,.544*o,.572,.211,.087],[-.289,.563*o,.514,.295,.171],[.013,.57*o,.486,.308,.187],[.37,.565*o,.455,.289,.18],[.872,.501*o,s?.355:.396,.257,.158],[1.23,.387*o,.292,.22,.134],[1.603,.267*o,.262,.156,.087],[1.882,.224*o,.249,.058,.033]],n,n?()=>Rf(t,!1,o):null),Yt(i,mn,o*.544,.569,a,.211,.088,.025),yt(i,s?Us:e,[[o*.321,.581,a+.001],[o*.432,.649,a-.013],[o*.677,.645,a],[o*.778,.593,a+.007]],.016),yt(i,Ue,[[o*.35,.529,a-.01],[o*.549,.487,a-.043],[o*.754,.546,a-.013]],.015),n)for(let l=0;l<7;l++){let c=.282+l*.064;tt(i,mn,o*(.512-l*.008),.643-l*(s?.014:.01),c,.224,.013,.033,.006).rotation.y=-o*.24}}if(Mh(i,e,[[.255,0,.827,.216,.324],[.378,0,.831,.264,.395],[.51,0,.809,.29,.432],[.824,0,.753,.268,.409],[1.205,0,.653,s?.218:.204,.347],[1.603,0,.534,.166,.259],[2.061,0,.448,.114,.103]],n,n?o=>Rf(t,!0,o):null),Yt(i,Ue,0,1.108,.33,.157,.126,.102),Yt(i,mn,0,1.114,.278,.131,.102,.069),Nt(i,li,[0,1.014,.219],[0,1.207,.219],.009),tt(i,Ue,0,1.27,.463,.403,.063,.123,.029),tt(i,s?mn:Ro,0,1.306,.463,.151,.026,.081,.012),n){let o=s?e:Ue,a=[[.595,1.182,1.231],[.941,1.039,1.214],[1.34,.855,1.168],[1.597,.764,.995],[1.758,.646,.714]];for(let l of wt)Kt(i,o,a.map(([c,h,u])=>[[l*.008,h,c],[l*.008,u,c]])),pe(i,t.number,"#ffffff","transparent",l*.013,1.097,1.256,.194,.123).rotation.y=l*Math.PI/2;yt(i,s?Us:e,a.map(([l,c,h])=>[0,h,l]),.009)}}function Dy(i,t,e,n,s){let r=n.id==="redbull",o=[],a=se(i,"Helmet and seat");Yt(a,mn,0,.713,-.05,.333,.115,.533),Yt(a,r?16054010:Ro,0,.954,.048,.177,.199,.207),Yt(a,r?Us:e,0,.994,.039,.181,.153,.213),Yt(a,mn,0,.972,-.013,.183,.103,.196),Yt(a,ue("Visor",r?7815971:2317449,.097,.75),0,.977,-.046,.179,.073,.175),Yt(a,r?e:Ue,0,1.13,.04,.107,.033,.123),Gt(a);let l=se(i,"Halo post");Nt(l,Ue,[0,.701,-.699],[0,1.253,-.745],.022);for(let c of wt){let h=[[c*.345,.728,.349],[c*.315,1.173,.145],[c*.314,1.251,-.058],[c*.25,1.261,-.551],[0,1.253,-.745]];if(yt(t,Ue,h,.034,26),s&&yt(t,r?Us:e,h.map(([u,f,d])=>[u,f+.03,d]),.008,26),yt(t,s?Ef:Ue,[[c*.259,.731,.413],[c*.318,.753,.062],[c*.32,.751,-.387],[c*.222,.731,-.638],[0,.714,-.717]],.053,20),Nt(t,Ue,[c*.312,.654,-.444],[c*.53,.867,-.839],.018),Nt(t,e,[c*.316,.718,-.524],[c*.557,.889,-.841],.014),tt(t,r?Us:e,c*.545,.899,-.854,.25,.093,.107,.042),s){tt(t,mn,c*.545,.9,-.803,.225,.077,.031,.014);let u=Ut(i,new Me(.206,.061),li,c*.545,.9,-.785);o.push(u),yt(t,li,[[c*.165,.724,-.792],[c*.152,.775,-.803],[c*.115,.782,-.82]],.004)}}return{hide:[a,l],screens:o}}function bh(i=dn,t=!1){let e=new ce,n=se(e,"Aero and chassis"),s=[];e.name=i.name+" "+(i.number||"");let r=i.id==="redbull",o=ue(i.paint||"Paint",i.color,r?.218:.304,.3,{clearcoat:r?.94:.64,clearcoatRoughness:.157}),a=r?Us:o,l=Ut(e,new Me(2.95,6.5),Ry,0,.037,0);l.name="Ground shadow",l.rotation.x=-Math.PI/2,B(n,Ue,0,.115,.18,.615,.084,3.25),Ly(n,i,o,t),Py(n,o,a,r,t,i);for(let d of wt)for(let p of[-1.68,1.65])s.push(Iy(e,d,p,t));let{hide:c,screens:h}=Dy(e,n,o,i,t),u=new Vt({color:6489364}),f=se(e,"Brake glow");for(let d of[-1,0,1]){let p=new ns(new Ni({map:Ey,transparent:!0,depthWrite:!1,blending:js}));p.position.set(d*.538,d?.826:.32,d?2.544:2.399),p.scale.set(d?.32:.64,.68,1),f.add(p);let x=t?7:1;for(let m=0;m<x;m++)B(n,u,d*.538,(d?.826:.32)+.029*(m-(x-1)/2),d?2.512:2.33,d?.025:.127,t?.024:.19,.013)}return f.visible=!1,Gt(n),{root:e,wheels:s,hide:c,screens:h,brake(d){f.visible=d,u.color.setHex(d?16718598:6489364)}}}function jp(i=dn){let t=i.id==="redbull",e=t?Ro:ue("Papaya controls",16742400,.32),n=new ce;n.name="Formula steering wheel",tt(n,Ef,0,0,0,.365,.164,.044,.018);for(let l of wt){tt(n,li,l*.135,.011,-.035,.136,.099,.012,.006).rotation.z=l*.181,yt(n,e,[[l*.15,.083,.012],[l*.177,.092,.013],[l*.199,.065,.025]],.005);for(let c=0;c<5;c++)B(n,Ue,l*.209,.023-c*.02,.014,.02,.006,.038).rotation.z=l*.157}for(let l of[-1,1]){Yt(n,mn,l*.185,-.013,0,.039,.112,.045),B(n,Ue,l*.147,.004,.022,.067,.155,.026);for(let c=0;c<3;c++){let h=(l===1?[2744784,13962260,16772120]:[2386413,16744960,6610259])[c],u=.057-.049*c;Nt(n,mn,[l*.15,u,.034],[l*.15,u,.042],.019),Ut(n,new is(.015,.002,6,24),li,l*.15,u,.042),Yt(n,h,l*.15,u,.043,.013,.013,.006),pe(n,(l===1?["N","P","R"]:["D","+","\u2212"])[c],"#fff","transparent",l*.15,u,.05,.016,.014)}}for(let l of[-.086,0,.086])Nt(n,li,[l,-.078,.021],[l,-.078,.033],.022),Nt(n,mn,[l,-.078,.033],[l,-.078,.046],.017),B(n,e,l,-.069,.047,.004,.012,.003);B(n,li,0,.002,.022,.235,.122,.005),Gt(n);let s=Bt(512,256,()=>{}),r=s.image.getContext("2d");Ut(n,new Me(.228,.115),new Vt({map:s}),0,.002,.026),n.position.set(0,.854,-.49),n.rotation.x=-.27;let o="";function a(l,c,h,u){n.rotation.z=-u*.36;let f=Math.round(h*14),d=[l,c,f].join();if(d!==o){o=d,r.fillStyle=t?"#061e5a":"#101421",r.fillRect(0,0,512,256);for(let p=0;p<14;p++)r.fillStyle=p>f?"#242939":p<5?"#2cff88":p<10?"#ff2245":"#69d7ff",r.beginPath(),r.arc(22+p*36,21,12,0,6.29),r.fill();r.fillStyle=t?"#ffd100":"#fa800a",r.fillRect(185,52,142,167),r.fillStyle="#111217",r.textAlign="center",r.font="bold 158px Arial",r.fillText(l,256,192),r.fillStyle="#9badba",r.font="bold 29px Arial",r.fillText("MPH",88,107),r.fillText("CAR",418,107),r.fillStyle="#fefeff",r.font="bold 68px Arial",r.fillText(c,88,179),r.fillText(i.number,418,179),r.fillStyle=t?"#ffd100":"#fa800a",r.font="bold 24px Arial",r.fillText(i.name.toUpperCase(),256,248),s.needsUpdate=!0}}return a(1,0,0,0),{group:n,eye:new U(0,1.098,-.035),update:a}}function tm(i){let t=new Kc({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"}),e,n;return(s,r,o)=>{(s.free?n??=Qp(t,!0):e??=Qp(t,!1))(s,r,o)}}function Qp(i,t){let e=new ra,n=new hn(63,1,.08,5800),s=t?Vp(e):Ep(e),r=[14555172,1853343,43407,15592947,7288521,1477329,13902905],o=new Map,a=new Map,l=[],c,h,u,f;function d(w){if(f===w)return;for(let L of l)L.root.visible=!1;u&&u({flight:!0}),f=w;let v=!!w.year;if(!t){let L=e.userData.pitBoard,D=L.image.getContext("2d"),N=w===rh,{width:V,height:O}=L.image;D.fillStyle=N?"#1032a0":"#ff7800",D.fillRect(0,0,V,O),D.fillStyle=N?"white":"#151515",D.fillText(v?"DRIVERA   /   PIT":w.number+"   /   "+w.driver.split(" ")[1].toUpperCase(),V/2,O*.54,V*.92),L.needsUpdate=!0}if(!o.has(w)){let L=v?Wa(w):bh(w,!0),D=v?L.dash:jp(w);v||L.root.add(D.group),e.add(L.root),o.set(w,{car:L,dash:D,team:!t&&Wp(e,L,w)})}let T=o.get(w);if(c=T.car,h=T.dash,u=T.team,t){l=[c];return}if(v){let L=r.map((D,N)=>{let V=po(N,w);if(!a.has(V)){let O=Wa({...V,color:V.id==="prizm"?V.color:D},!1);e.add(O.root),a.set(V,O)}return a.get(V)});l=[c,...L];return}if(!a.has(r)){let L=r.slice(1).map(D=>bh({color:D}));L.forEach(D=>e.add(D.root)),a.set(r,L)}let R=w===dn?rh:dn;if(!a.has(R)){let L=bh(R,!0);e.add(L.root),a.set(R,L)}l=[c,a.get(R),...a.get(r)]}let p=t?[]:e.children.filter(w=>w.isGroup||w.isMesh&&!w.isInstancedMesh&&w!==s).filter(w=>!w.userData.ground).map(w=>{let v=w.position.clone();return w.isMesh&&(w.geometry.boundingSphere||w.geometry.computeBoundingSphere(),v.copy(w.geometry.boundingSphere.center)),{child:w,center:v}}),x=cp(e),m=new ce;e.add(m);for(let w=0;w<24;w++){let v=new Qe(new yn(.033,.033,.19),new Vt({color:w%3?16761166:16775899}));m.add(v)}let g,y,_=-1;function M(w){if(!g){let v=new Yr(128),T=new qr(.1,5800,v);T.position.copy(w.position),T.position.y+=1.43,w.visible=!1,T.update(i,e),w.visible=!0;let R=new ho(i);g=R.fromCubemap(v.texture),R.dispose(),v.dispose()}w.traverse(v=>{v.material?.isMeshPhysicalMaterial&&(v.material.envMap=g.texture,v.material.envMapIntensity=.81,v.material.needsUpdate=!0)}),w.userData.lit=!0}function S(){if(!y){let R=new jn(384,104);R.texture.repeat.x=-1,R.texture.offset.x=1,y={rt:R,cam:new hn(19,384/104,.22,5800)}}if(!h.mirrorBound){let R=h.screen?[h.screen]:c.screens;for(let L of R)if(L.material=new Vt({map:y.rt.texture}),R.length===2){let D=L.geometry.attributes.uv;for(let N=0;N<D.count;N++)D.setX(N,D.getX(N)*.61+(L.position.x>0?.39:0));D.needsUpdate=!0}h.mirrorBound=!0}let w=performance.now();if(w-_<67&&_>=0)return;_=w;let{rt:v,cam:T}=y;T.aspect=h.screen?384/104:5.55,T.updateProjectionMatrix(),T.position.copy(c.root.localToWorld(new U(0,h.screen?h.eye.y+.06:.91,.1))),T.lookAt(c.root.localToWorld(new U(0,.77,11))),c.root.visible=!1,i.setRenderTarget(v),i.render(e,T),i.setRenderTarget(null),c.root.visible=!0}let A,b;return(w,v,T)=>{(A!==innerWidth||b!==innerHeight)&&(A=innerWidth,b=innerHeight,i.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt((matchMedia("(pointer:coarse)").matches?105e4:21e5)/A/b))),i.setSize(A,b,!1),n.aspect=A/b);let R=!!w.flight;if(x(w,T),R){e.userData.updateMarkers(w,n),u&&u(w),m.visible=!1;for(let F of l)F.root.visible=!1;n.position.copy(w.position),n.rotation.set(w.pitch,w.yaw,0,"YXZ"),n.fov=Math.max(62,w.overview?2*Math.atan(.78/n.aspect)*180/Math.PI:62),n.near=.36,n.updateProjectionMatrix(),e.fog.density=41e-5;for(let F of p)F.child.visible=!0;s.position.copy(n.position),i.render(e,n);return}t&&(e.userData.updateDoors(w),e.userData.updateLights(w),e.userData.updatePosts(w)),d(w.spec),t||(e.fog.density=.00245),n.near=v?.08:.22;let L=w.player,D=v&&!w.service&&!L.crash;if(l.forEach(({root:F,wheels:k,brake:Y},it)=>{let ot=it?w.bots[it-1]:L;if(F.visible=t||!!ot&&Math.abs(un(ot.s-L.s+Ae/2)-Ae/2)<450,!F.visible)return;let ut=t?sh(ot,w.spec):de(ot.s,ot.x);ur(F,ut),Y(ot.braking),ot.crash?F.rotateY(ot.impactSide*Math.PI*2*Pe(ot.crash/1.35)):it||w.inPit?F.rotateY(-ie(ot.side/(ot.v+10),-.16,.16)):t||F.rotateY(-dr(ot)),F.rotateZ(-ie(ut.k*ot.v*ot.v*62e-5,-.055,.055));for(let At of k)At.rotation.order="YXZ",At.rotation.x-=T*(ot.reverse?-1:1)*ot.v/At.position.y,At.position.z<0&&(At.rotation.y=it||w.inPit?-ut.k*2.8:-ot.steer*Math.min(.42,65*w.spec.base/Math.max(1,ot.v*ot.v)))}),u&&u(w),m.visible=L.cooldown>1.02,m.visible){ur(m,de(L.s,L.x));let F=1.6-L.cooldown;m.children.forEach((k,Y)=>{k.position.set(L.impactSide*(.95-F*(Y%7)),.23+F*(1+Y%5)-5*F*F,F*(4+Y*.47)+Math.sin(Y)),k.rotation.x=.14*(Y%5)-F,k.scale.setScalar(1-F/.59)})}if(h.group.visible=D,v||h.screen){let F=h.screen?L.v*dn.top/w.spec.top:L.v;h.update(L.reverse?"R":yr(F),Math.round(L.v*2.23694),Eo(F),L.steer,D?n.aspect:2)}c.hide.forEach(F=>F.visible=!D);let{pos:N,aim:V,fov:O}=lp(w,D,n.aspect);if(D){let F=c.root.localToWorld(h.eye.clone()).sub(N);N.add(F),V.add(F)}if(w.service){let F=de(L.s,L.x);N=F.p.clone().addScaledVector(F.right,-6.55).addScaledVector(F.dir,-3.85),N.y+=3.75,V=F.p,V.y+=.65,O=Math.max(49,2*Math.atan(.56/n.aspect)*180/Math.PI)}else L.cooldown>1.2&&(N.y+=.12*(L.cooldown-1.2)*Math.sin(L.cooldown*78));n.position.copy(N),t||e.userData.updateMarkers(w,n);for(let F of p)F.child.visible=F.center.distanceToSquared(N)<660**2;n.lookAt(V),n.fov=O,n.updateProjectionMatrix(),s.position.copy(N),(!w.spec.year||h.screen)&&!c.root.userData.lit&&M(c.root),D&&(h.screen||c.screens)&&S(),i.render(e,n)}}var Sh=class{constructor(){this.flight=!0,this.position=new U,this.jump("pits")}jump(t){if(this.overview=t==="overview",this.overview)this.position.set(0,1210,-543),this.yaw=0,this.pitch=-1.565;else{let e=t==="pits",n=e?0:wi[Number(t)-1].s,s=de(n-(e?144:90),e?68:-29);this.position.copy(s.p),this.position.y+=e?75:54;let r=de(n+(e?40:16)).p.sub(this.position);this.yaw=Math.atan2(-r.x,-r.z),this.pitch=Math.atan2(r.y,Math.hypot(r.x,r.z))}}look(t,e){this.yaw-=t,this.pitch=ie(this.pitch-e,-1.565,1.55)}update(t,e,n,s){let r=(p,x)=>Number(e.has(p))-Number(e.has(x));this.look(r("ArrowRight","ArrowLeft")*t*1.6,r("ArrowDown","ArrowUp")*t*1.25);let o=ie(r("KeyD","KeyA")+n.x,-1,1),a=ie(r("KeyW","KeyS")-n.y,-1,1),l=t*(s||e.has("ShiftLeft")||e.has("ShiftRight")?165:40),{position:c,yaw:h}=this,u=Math.sin(h),f=Math.cos(h);c.x=ie(c.x+(o*f-a*u)*l,-1060,1060),c.z=ie(c.z-(a*f+o*u)*l,-1440,435);let d=Gn(c.x,c.z)+1.75;c.y=ie(c.y+r("KeyE","KeyQ")*l*.8,d,1250),this.altitude=c.y-d+1.75}};var Ee,qa,em,Cf;function If(){if(window.AudioContext){if(!Ee){Ee=new AudioContext,qa=Ee.createGain(),qa.gain.value=0,qa.connect(Ee.destination);let i=Ee.createBiquadFilter();i.type="lowpass",i.frequency.value=1280,i.connect(qa),em=["sawtooth","triangle","sine"].map(e=>{let n=Ee.createOscillator();return n.type=e,n.connect(i),n.start(),n}),Cf=Ee.createBuffer(1,Ee.sampleRate*.45,Ee.sampleRate);let t=Cf.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}Ee.resume().catch(()=>{})}}function Pf(){if(!Ee)return;let i=Ee.createBufferSource(),t=Ee.createGain(),e=Ee.createBiquadFilter();i.buffer=Cf,e.type="lowpass",e.frequency.setValueAtTime(2300,Ee.currentTime),e.frequency.exponentialRampToValueAtTime(95,Ee.currentTime+.35),t.gain.setValueAtTime(.38,Ee.currentTime),t.gain.exponentialRampToValueAtTime(.001,Ee.currentTime+.41),i.connect(e),e.connect(t),t.connect(Ee.destination),i.start()}function Th(i){if(!Ee)return;let t=Ee.createOscillator(),e=Ee.createGain();t.frequency.value=i?1e3:520,e.gain.setValueAtTime(.09,Ee.currentTime),e.gain.exponentialRampToValueAtTime(.001,Ee.currentTime+.21),t.connect(e),e.connect(Ee.destination),t.start(),t.stop(Ee.currentTime+.23)}function Ya(i,t,e){if(!Ee)return;let n=yr(i)===1?58+i*10:210+Eo(i)*85;em.forEach((s,r)=>s.frequency.setTargetAtTime(n*[1,1.014,2.996][r],Ee.currentTime,.034)),qa.gain.setTargetAtTime(e?t?.048:.021:0,Ee.currentTime,.028)}function nm(){if(Ee){Pf();for(let i=0;i<18;i++){let t=Ee.currentTime+.015+i*i*.002,e=Ee.createOscillator(),n=Ee.createGain();e.frequency.value=1350+Math.random()*5100,n.gain.setValueAtTime(.038/(1+i*.2),t),n.gain.exponentialRampToValueAtTime(1e-4,t+.22),e.connect(n),n.connect(Ee.destination),e.start(t),e.stop(t+.23)}}}var at=i=>document.getElementById(i),Uy=i=>'<svg><use href="#'+i+'"/></svg>',Yn=at("panel"),Mr="race",Dn=!0,Wi=0,Ja=!1,wh,bt,rn="menu",ci=0,$a=0,Ah=0,br=new Set,Ka=new Map;function Po(){br.clear(),Ka.clear(),document.querySelectorAll(".pressed").forEach(i=>i.classList.remove("pressed"))}var Lf={easy:"Strong steering help smooths out turns and catches slides.",normal:"Brake before turning for a clean line. Stay on the gas to slide, then countersteer to catch it.",hard:"No steering help. Unwind the wheel on exit and countersteer to catch slides."},Za="normal",Zn=dn,im,sm=()=>Zn===dn?"ra-best":"ra-best-"+Zn.id;try{let i=localStorage.getItem("ra-handling");Object.hasOwn(Lf,i)&&(Za=i);let t=localStorage.getItem("ra-car");Zn=oh.find(e=>e.id===(t==="escort"?"tempo":t))||dn,Dn=localStorage.getItem("ra-audio")!=="off"}catch{}function rm(i){Zn=i,Wi=0;try{Wi=Number(localStorage.getItem(sm()))||0}catch{}at("menu").dataset.car=i.id,at("modelYear").textContent=i.year||i.number,at("driverName").textContent=i.driver||i.name,at("driverInfo").textContent=i.year?i.paint+" \xB7 "+i.type:i.team+" \xB7 "+i.name.split(" ").at(-1),Lo()}function om(i){im=i,at("carPreview").dataset.car=i.id,at("carYear").textContent=i.year||"No. "+i.number,at("carName").textContent=i.name,at("carFinish").textContent=i.paint+"  \xB7  "+(i.driver||i.type);for(let t of at("carOptions").children)t.setAttribute("aria-pressed",t.dataset.id===i.id)}for(let i of oh){let t=document.createElement("button");t.dataset.id=i.id,t.innerHTML="<i></i><span>"+i.name+"</span><small>"+(i.year||"#"+i.number)+"</small>",t.firstElementChild.style.backgroundColor="#"+i.color.toString(16).padStart(6,"0"),t.onclick=()=>om(i),at("carOptions").append(t)}at("garageBtn").onclick=()=>{om(Zn),at("garage").showModal(),at("carOptions").querySelector("[aria-pressed=true]").focus()};at("closeGarage").onclick=()=>at("garage").close();at("chooseCar").onclick=()=>{rm(im),Eh("ra-car",Zn.id),at("garage").close()};function Eh(i,t){try{localStorage.setItem(i,t)}catch{}}var fs=()=>at("venue").value==="cinema";at("venue").onchange=Lo;function Lo(){let i=fs();at("menu").classList.toggle("cinema",i),at("town").textContent=i?"Oak Creek, WI":"Elkhart Lake, WI",document.querySelector("h1").innerHTML=i?"South Shore<br><em>Cinema</em>":"Road<br><em>America</em>",document.querySelector(".stats").innerHTML=i?"Marcus Theatres<i></i>7261 S 13th St":"4.048 miles<i></i>14 turns<i></i>172 ft drop",document.querySelector(".modes").hidden=i,document.querySelector(".circuit").hidden=i,at("freeInfo").hidden=!i;for(let t of["race","trial","fly"])at(t).setAttribute("aria-pressed",Mr===t);at("start").firstElementChild.textContent=i?"Start Free Drive":Mr==="fly"?"Start Free Flight":Mr==="race"?"Start Race":"Start Time Trial",at("pb").textContent=Wi?"Best "+Ds(Wi):"Unlimited laps",document.querySelectorAll(".sound").forEach(t=>{t.innerHTML=Uy(Dn?"sound":"mute")+(t.closest("dialog")?"Sound "+(Dn?"on":"off"):""),t.title=Dn?"Mute audio":"Enable audio",t.setAttribute("aria-label",t.title)})}function Uf(){Dn=!Dn,Eh("ra-audio",Dn?"on":"off"),Dn&&(If(),Th(!1)),Lo()}function ja(i,t,e){Yn.innerHTML="<h2>"+i+"</h2>"+t,e.forEach(([n,s,r])=>{let o=document.createElement("button");o.textContent=n,o.onclick=s,o.className=r||"",Yn.append(o)}),Yn.open||Yn.showModal(),Yn.scrollTop=0,Lo()}function am(){let i=document.createElement("fieldset");i.id="handling",i.innerHTML='<legend>Driving difficulty</legend><div></div><p aria-live="polite"></p>';let t=i.querySelector("div");function e(){for(let n of t.children)n.setAttribute("aria-pressed",n.value===Za);i.querySelector("p").textContent=Lf[Za]}for(let n of Object.keys(Lf)){let s=document.createElement("button");s.value=n,s.textContent=n[0].toUpperCase()+n.slice(1),s.onclick=()=>{Za=n,rn==="paused"&&(bt.difficulty=n),Eh("ra-handling",n),e()},t.append(s)}e(),Yn.querySelector("h2").after(i)}function lm(){if(fs()){ja("Controls","<p>W / \u2191 accelerates. Hold S / \u2193 or the brake pedal to stop and reverse. A / D or \u2190 / \u2192 steers.</p><p>C switches cameras. P or Esc pauses. Restart returns you to the entrance aisle.</p>",[["Back",Df,"start"]]);return}ja("Controls",[["Accelerate","W &nbsp; / &nbsp; \u2191"],["Brake","S &nbsp; / &nbsp; \u2193"],["Steer","A D &nbsp; / &nbsp; \u2190 \u2192"],["Change camera","C"],["Request / cancel pit lane","B"],["Pause / resume","Esc &nbsp; / &nbsp; P"],["Sound","M"]].map(([i,t])=>'<div class="row">'+i+"<em>"+t+"</em></div>").join("")+'<p>Press B or tap Pit anytime to book the next stop. Or steer right into the marked lane after Turn 14. Keep accelerating. The crew guides you in, changes all four tires and repairs damage. Wait for the green board.</p><p>In Free Flight, use WASD to move, Q/E to descend or climb, and drag to look around. On touchscreens use the joystick and height arrows.</p><p>On touchscreens, hold the pedals and steering arrows together. Tap the camera to switch views.</p><p>Brake before turning. Grass and gravel reduce grip. Hard impacts cause spins and damage. Watch tire condition beside the speedometer. The numbered boards count down in 100-foot steps.</p><small>Track outline adapted from <a href="https://commons.wikimedia.org/wiki/File:Road_America.svg" target="_blank" rel="noopener">Will Pittenger</a> \xB7 <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a><br>Elevations from USGS 3DEP along a route by <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">\xA9 OpenStreetMap contributors</a>.</small>',[["Back",Df,"start"]]),am()}function cm(){return bt.player.s<0?0:bt.time-bt.lapStart}function Df(){rn==="paused"?hm():Yn.close()}function Io(){Yn.close(),Po(),Ff(),rn="menu",at("flight").hidden=!0,at("hud").hidden=!0,at("menu").hidden=!1,Ya(0,!1,!1),Lo()}function Rh(){rn!=="loading"&&(Yn.close(),Po(),rn="loading",at("start").firstElementChild.textContent=fs()?"Loading cinema\u2026":"Preparing grid\u2026",Dn&&(fs()||Mr!=="fly")&&If(),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{if(wh??=tm(at("view")),!fs()&&Mr==="fly"){bt=new Sh,rn="flying",at("menu").hidden=!0,at("flight").hidden=!1,at("flight").classList.remove("clean"),at("boost").setAttribute("aria-pressed","false"),at("jump").value="",pm(0),$a=performance.now();return}bt=fs()?new nh(Zn):new vh(Mr==="race",Zn,Za);for(let i of document.querySelectorAll(".readouts,#record,#map,#pit,#hint,#center,#condition"))i.hidden=fs();at("hud").querySelector('[data-key="ArrowDown"]').textContent=fs()?"Brake / R":"Brake",at("placeBox").hidden=!bt.race,at("dots").innerHTML=bt.bots.map(()=>'<circle r="30"/>').join(""),Ah=1+Math.random()*1.8,ci=fs()?-1:bt.race?4.5+Ah:3.2,rn="running",wh(bt,Ja,0),fm(),at("menu").hidden=!0,at("hud").hidden=!1,$a=performance.now()}catch(i){console.error(i),Io(),ja("3D unavailable","<p>Enable WebGL 2 and hardware acceleration in your browser, then reload the game.</p>",[["Back",Io]])}})))}function hm(){ja("Paused",bt.free?"<p>South Shore Cinema \xB7 Free Drive</p>":"<p>"+(bt.race?"Race":"Time Trial")+" &nbsp; / &nbsp; Lap "+bt.lap+" &nbsp; / &nbsp; "+Ds(cm())+"</p>",[["Resume",Nf,"start"],["Restart",Rh],["Controls",lm],["Sound",Uf,"sound"],["Main menu",Io]]),bt.free||am()}function Ch(){rn==="running"&&(rn="paused",Ya(0,!1,!1),Po(),hm())}function Nf(){Yn.close(),rn="running",$a=performance.now(),Po()}function Ny(){rn="finished",Ya(0,!1,!1),Po(),ja(bt.rank===1?"Race won":"Race complete",'<div class="row">Position<em>'+bt.rank+" / 8</em></div>"+bt.splits.map((i,t)=>'<div class="row">Lap '+(t+1)+"<span>"+Ds(i)+"</span></div>").join("")+'<div class="row">Race time<em>'+Ds(bt.player.finish)+"</em></div>",[["Race again",Rh,"start"],["Main menu",Io]])}function um(){Ja=!Ja}function fm(){let i=bt.player;at("speed").textContent=Math.round(i.v*2.23694);let t=i.v*dn.top/Zn.top;if(at("gear").textContent=i.reverse?"R":yr(t),at("rpm").style.transform="scaleX("+Eo(t)+")",at("hud").classList.toggle("openSeat",Ja&&!Zn.year&&!i.crash),bt.free){at("lights").hidden=!0,at("service").hidden=!0,at("hud").classList.remove("working");return}let e=Z0(i.s),n=un(e.s-i.s);at("place").innerHTML=bt.rank+"<em> / 8</em>",at("lap").innerHTML=(bt.ended?3:bt.lap)+(bt.race?"<em> / 3</em>":""),at("time").textContent=Ds(cm()),at("record").textContent=(bt.last?"Last "+Ds(bt.last)+"  ":"")+(!bt.race&&Wi?"Best "+Ds(Wi):"");let s=de(e.s).k>0?"\u21B1":"\u21B0",r=s+"  "+(e.name.startsWith("Turn ")?e.name:"T"+e.n+" \xB7 "+e.name)+(n<Ae/2?"  /  "+Math.round(n*3.28084)+" ft":""),o=i.v>bt.target(i.s+15)*(1-.09*i.wear)+1||!!i.surface||i.cooldown>0;o&&(r=i.surface?i.surface+"  /  LOW GRIP":s+"  BRAKE   /   T"+e.n),i.cooldown>0&&(r=i.crash?"SPIN  /  Recovering":"Contact  /  "+Math.round(i.damage*100)+"% damage"),at("condition").textContent="Tires "+Math.round(100-i.wear*100)+"%"+(i.damage?"   DMG "+Math.round(i.damage*100)+"%":""),at("condition").classList.toggle("worn",i.wear>.6||i.damage>.2);let a=Vn(i.s),l=bt.inPit?"In pit":bt.pitRequested?"Pit \u2713":"Pit";at("pit").textContent=l,at("pit").setAttribute("aria-label",bt.inPit?"In pit lane":bt.pitRequested?"Cancel pit request":"Request pit lane"),at("pit").setAttribute("aria-pressed",bt.inPit||bt.pitRequested),at("pit").disabled=bt.inPit;let c=bt.service;bt.inPit?r=a<-398?"Pit entry":a>348?"Pit exit  /  Merge":bt.serviced?a<Hn+26?"GO  /  Fresh tires":"Pit lane  /  50 mph":c?"STOP  /  Hold":"Box "+(Zn.number||81)+"  /  "+Math.max(0,Math.round((Hn-a)*3.28084))+" ft":!o&&bt.pitRequested&&a<-480&&a>-900?r="Pit booked  /  Next entry":!o&&a>=-732&&a<-480&&(r="Pit lane  /  B or tap Pit"),at("hint").textContent=r,at("hint").classList.toggle("warn",o&&!bt.inPit),at("service").hidden=!c,at("hud").classList.toggle("working",!!c),c&&(at("task").textContent=c<.6?"Jacks up":c<1.7?"Wheels off":c<3?"New tires":c<3.7?"Tightening":"Clear",at("stopTime").textContent=c.toFixed(2)+" s",at("service").querySelector("i").style.transform="scaleX("+c/df+")"),at("lights").hidden=!(bt.race&&ci>0),at("lights").hidden||Array.from(at("lights").children).forEach((u,f)=>u.classList.toggle("on",ci<=Ah+4-f)),at("center").textContent=ci>0?bt.race?"":Math.min(3,Math.ceil(ci)):ci>-.82?"GO!":bt.flash&&bt.time-bt.lapStart<1.8?bt.flash:"";function h(u,f){let[d,p]=Na(f.s);u.setAttribute("cx",d),u.setAttribute("cy",p)}h(at("me"),i),bt.bots.forEach((u,f)=>h(at("dots").children[f],u))}function dm(i){if(requestAnimationFrame(dm),rn!=="running"&&rn!=="flying")return;let t=Math.min(.1,Math.max(0,(i-$a)/1e3));if($a=i,rn==="flying")return pm(t);let e=(f,d)=>br.has(f)||br.has(d)||[...Ka.values()].includes(f),n={gas:e("ArrowUp","KeyW"),brake:e("ArrowDown","KeyS"),steer:+e("ArrowRight","KeyD")-e("ArrowLeft","KeyA")},s=ci;ci-=t;let r=f=>bt.race?Math.max(0,Math.ceil(f-Ah)):Math.ceil(f);Dn&&s>0&&(ci<=0||r(s)!==r(ci))&&Th(ci<=0);let o=bt.brokenCount,a=bt.brokenMarkers?.size,l=bt.player.cooldown,c=bt.stops,h=bt.lap,u=Math.min(t,-ci);for(;u>0;){let f=Math.min(.01,u);bt.update(f,n),u-=f}if(!bt.free&&bt.lap>h&&!bt.race){let f=!Wi||bt.last<Wi;f&&(Wi=bt.last,Eh(sm(),Wi)),bt.flash=f?"New best!":"Lap "+h+" complete"}Dn&&bt.brokenCount>o&&nm(),Dn&&(bt.player.cooldown>l||bt.brokenMarkers?.size>a)&&Pf(),Dn&&bt.stops>c&&Th(!0),Ya(bt.player.v*dn.top/Zn.top,(bt.player.reverse?n.brake:n.gas)&&!bt.player.braking&&!bt.service&&!bt.player.crash,Dn),fm(),wh(bt,Ja,t),bt.ended&&Ny()}at("track").setAttribute("d","M"+Array.from({length:1300},(i,t)=>Na(t*Ae/1300)).join("L")+"Z");at("start").onclick=Rh;at("controls").onclick=lm;at("cam").onclick=um;at("pauseBtn").onclick=Ch;document.querySelector(".sound").onclick=Uf;for(let i of["race","trial","fly"])at(i).onclick=()=>{Mr=i,Lo()};document.fullscreenEnabled||(at("full").hidden=!0);at("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();Yn.oncancel=i=>{i.preventDefault(),rn==="paused"&&Yn.querySelector(".sound")?Nf():rn!=="finished"&&Df()};window.addEventListener("keydown",i=>{if(!(at("garage").open||i.target===at("venue"))&&!(i.repeat||i.metaKey||i.altKey||i.ctrlKey)){if(rn==="flying"){if(i.code==="Escape")return Io();if(i.code==="KeyH"&&at("flight").classList.toggle("clean"),i.target===at("jump")||i.code==="Tab")return;i.code.startsWith("Arrow")&&i.preventDefault(),br.add(i.code);return}if(i.code==="KeyM"&&Uf(),i.code==="KeyP"&&rn==="paused")return Nf();if(rn==="menu"&&!Yn.open&&i.code==="Enter"&&!i.target.closest("button"))return Rh();rn==="running"&&(i.code==="Tab"||i.code==="Enter"&&i.target.closest("button")||(i.preventDefault(),i.code==="Escape"||i.code==="KeyP"?Ch():i.code==="KeyC"?um():i.code==="KeyB"&&!bt.free?bt.togglePit():br.add(i.code)))}});window.addEventListener("keyup",i=>br.delete(i.code));window.addEventListener("blur",()=>{Po(),Ff(),Ch()});document.addEventListener("visibilitychange",()=>{document.hidden&&Ch()});document.querySelectorAll("[data-key]").forEach(i=>{i.onpointerdown=t=>{t.preventDefault(),i.setPointerCapture(t.pointerId),Ka.set(t.pointerId,i.dataset.key),i.classList.add("pressed")},i.onpointerup=i.onpointercancel=i.onlostpointercapture=t=>{Ka.delete(t.pointerId),i.classList.remove("pressed")},i.oncontextmenu=t=>t.preventDefault()});at("pit").onclick=()=>bt.togglePit();at("exitFly").onclick=Io;at("boost").onclick=()=>at("boost").setAttribute("aria-pressed",at("boost").getAttribute("aria-pressed")!=="true");for(let i of wi)at("jump").add(new Option("T"+i.n+" \xB7 "+i.name,i.n));at("jump").onchange=()=>{bt.jump(at("jump").value),at("jump").value="",at("jump").blur()};var vr={x:0,y:0},Ns=null;function Ff(){vr.x=vr.y=0,Ns=null,at("stick").firstElementChild.style.transform=""}at("stick").onpointerdown=i=>{at("stick").setPointerCapture(i.pointerId),at("stick").onpointermove(i)};at("stick").onpointermove=i=>{if(!at("stick").hasPointerCapture(i.pointerId))return;let t=at("stick").getBoundingClientRect(),e=i.clientX-t.left-t.width/2,n=i.clientY-t.top-t.height/2,s=Math.max(34,Math.hypot(e,n));vr.x=e/s,vr.y=n/s,at("stick").firstElementChild.style.transform="translate("+vr.x*34+"px,"+vr.y*34+"px)"};at("stick").onlostpointercapture=Ff;at("flight").onpointerdown=i=>{i.target.closest("button,select,#stick,.flightPanel")||(at("jump").blur(),at("flight").setPointerCapture(i.pointerId),Ns=i)};at("flight").onpointermove=i=>{if(Ns?.pointerId!==i.pointerId)return;let t=2.35/Math.max(460,Math.min(innerWidth,innerHeight));bt.look((i.clientX-Ns.clientX)*t,(i.clientY-Ns.clientY)*t),Ns=i};at("flight").onlostpointercapture=i=>{Ns?.pointerId===i.pointerId&&(Ns=null)};function pm(i){let t=new Set([...br,...Ka.values()]);bt.update(i,t,vr,at("boost").getAttribute("aria-pressed")==="true");let[e,n]=J0(bt.position);at("pointer").setAttribute("transform","translate("+e+","+n+") rotate("+-bt.yaw*180/Math.PI+")"),at("altitude").textContent=Math.round(bt.altitude*3.28084)+" ft AGL",wh(bt,!1,i)}rm(Zn);requestAnimationFrame(dm);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
